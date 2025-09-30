import { Book } from "./book.js"

class Library {
    constructor(books) {
        this.books = books
    }

    hasBook(bookId) {
        return this.books.find((book) => book.id === bookId)
    }

    flipBookReadStatus(bookIdToUpdate) {
        let book = this.books.find((book) => book.id === bookIdToUpdate)
        book.isRead = !(book.isRead)
    }

    addNewBook(newBookName) {
        let currentBookNames = this.books.map(book => book.name)
        let duplicate = currentBookNames.includes(newBookName) 
        if (duplicate) {
            return false
        }
        
        let newBook = new Book(newBookName)
        this.books.push(newBook)
        return true
    }

    removeBook(bookIdToDelete) {
        this.books = this.books.filter(book => book.id != bookIdToDelete)
    }

}

export {Library}