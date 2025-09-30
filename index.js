let log = console.log
// const bookList = document.getElementById("bookList")
const newBookButton = document.getElementById("newBookButton")
// const submitNewBookButton = document.getElementById("submitNewBookButton")
// const debugButton = document.getElementById("debugButton")
const dialog = document.getElementById("newBookDialog")
const form = document.getElementById("newBookForm")
const closeFormButton = document.getElementById("closeFormButton")

import {Library} from "./library.js"
import {Book} from "./book.js"

const myLibrary = new Library(
    [
        new Book("Harry Potter"),
        new Book("Lord of the rings")
    ]
)

function updateShownBookList() {
    const shownBookList = document.getElementById("bookList")

    // clear any current items
    shownBookList.innerHTML = ""

    // Rerender library books
    for (let book of myLibrary.books) {
    
        const newLi = document.createElement("li")
        newLi.setAttribute("id", book.id)
        newLi.className = "bookItem"

        const bookText = document.createElement("p")
        bookText.innerText = `${book.name}`
        newLi.appendChild(bookText)
    
        const btnDiv = document.createElement("div")
        btnDiv.className = "bookActions"
        const readButton = document.createElement("button")
        readButton.innerText = book.isRead ? "Read" : "Unread"
        readButton.className = book.isRead ? "read" : "unread"
        readButton.addEventListener("click", (e) => {
            e.preventDefault()
            myLibrary.flipBookReadStatus(book.id)
            updateShownBookList()
        })
        btnDiv.appendChild(readButton)

        const removeButton = document.createElement("button")
        removeButton.innerText = "Remove"
        removeButton.addEventListener("click", (e) => {
            e.preventDefault()
            myLibrary.removeBook(book.id)
            updateShownBookList()
        })
        
        btnDiv.appendChild(removeButton)

        newLi.appendChild(btnDiv)

        shownBookList.appendChild(newLi)
    }
}

newBookButton.addEventListener("click", (event) => {
    event.preventDefault()
    log("test")
    dialog.showModal()
})


form.addEventListener("submit", (event) => {
    event.preventDefault()
    const formData = new FormData(form)
    const bookName = formData.get("bookName")
    let newBookAdded = myLibrary.addNewBook(bookName)
    if (!newBookAdded) {
        alert("This book was already added!")
        form.reset()
        return
    }
    updateShownBookList()
    form.reset()
    dialog.close()
})


closeFormButton.addEventListener("click", (e) => {
    e.preventDefault()
    dialog.close()
})


updateShownBookList()
