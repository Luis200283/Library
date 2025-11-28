const bookContainer = document.getElementById('library-cont')
const addBook = document.getElementById('add-book')
const blurWindow = document.getElementById('blur-window')
const out = document.getElementById('but2')
const add = document.getElementById('but1')
const inputName = document.getElementById('name')
const inputAuthor = document.getElementById('author')
const inputYear = document.getElementById('year')

const myLibrary = [
    {
        name: '100 años de soledad',
        year: 1967,
        author: 'Gabriel Garcia Marquez',
        id: "h12h3h1h2"
    },
    {
        name: 'Cronicas de una muerte anunciada',
        year: 1981,
        author: 'Gabriel Garcia Marquez',
        id: "k234k23kk"

    },
    {
        name: 'Amor en los timepos de colera',
        year: 1985,
        author: 'Gabriel Garcia Marquez',
        id: "l6vo34j3h34"
    },
]


function Book(name, year, author) {
    this.name = name
    this.year = year
    this.author = author
    this.id = crypto.randomUUID()
}

function addBookToLibrary(name, year, author) {
    let newBook = new Book(name, year, author)

    console.log(myLibrary)
    console.log(myLibrary, myLibrary.includes())

    if (!myLibrary.find(book => book.name === newBook.name)) {
        myLibrary.push(newBook)
        bookContainer.insertAdjacentHTML('beforeend', `<div class="book-prototype"><div class="borde"><h3>${newBook.name}</h3><img src="./imagenes/leyendo.png" alt=""><h5>${newBook.author}</h5></div></div>`)
    }

    blurWindow.style.visibility = 'hidden'
}

addBook.addEventListener('click', () => {
    blurWindow.style.visibility = 'visible'
})

out.addEventListener('click', () => {
    blurWindow.style.visibility = 'hidden'
})

add.addEventListener('click', () => {
    let name = inputName.value
    let year = inputYear.value
    let author = inputAuthor.value

    addBookToLibrary(name, year, author)
})

function showBooks() {
    myLibrary.forEach((val) => {
        bookContainer.insertAdjacentHTML('beforeend', `<div class="book-prototype" ><div class="borde"><h3>${val.name}</h3><img src="./imagenes/leyendo.png" alt=""><h5>${val.author}</h5></div></div>`)
    })
}

window.addEventListener('load', showBooks)
