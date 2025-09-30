class Book {
    constructor(name) {
        this.id = crypto.randomUUID()
        this.name = name
    }
}

export {Book}