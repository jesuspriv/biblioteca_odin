const btnModal = document.querySelector("#btn-modal");
const btnClose = document.querySelector("#btn-close");
const btnSubmit = document.querySelector("#btn-submit");
const miDialogo = document.querySelector('dialog');
const bookForm = document.querySelector("#book-form");


btnModal.addEventListener('click',  () =>{
    miDialogo.showModal()
})
btnClose.addEventListener('click',  () =>{
    miDialogo.close()
})
bookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.querySelector("#titulo").value;
    const author = document.querySelector("#autor").value;
    const pages = document.querySelector("#paginas").value;
    const read = document.querySelector("#leido").checked;
    
    addBookToLibrary(title, author, pages, read);
    displayBooks();
    miDialogo.close();
})

let myLibrary = [];

class Book{
    constructor(title, author, pages, read){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
    }

    toggleRead(){
    this.read = !this.read;
    }

}


//function Book(title, author, pages, read) {}



function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);

  myLibrary.push(newBook);

  return newBook;
}

function displayBooks(){
    const container = document.querySelector("#container-card");

    container.innerHTML = '';

    myLibrary.forEach(book => {
        const card = document.createElement('div');
        card.classList.add('book-card');
    
    const titleElement = document.createElement('h3');
    titleElement.textContent = book.title;

    const authorElement = document.createElement('p');
    authorElement.textContent = `Autor: ${book.author}`;

    const pagesElement = document.createElement('p');
    pagesElement.textContent = `${book.pages} páginas`;

    const readElement = document.createElement('p');
    readElement.textContent = book.read ? 'Estado: Leído' : 'Estado: No leído';

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('btn-delete');
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.dataset.id = book.id;

    const changeBtn = document.createElement('button');
    changeBtn.classList.add('btn-toggle-read');
    changeBtn.textContent = 'Cambiar estado';
    changeBtn.dataset.id = book.id;
    
    changeBtn.addEventListener('click', () => {
        const foundBook = myLibrary.find(book => book.id === changeBtn.dataset.id)
        foundBook.toggleRead();
        displayBooks() 
    })

    deleteBtn.addEventListener('click', () =>{
        const id = deleteBtn.dataset.id;
        myLibrary = myLibrary.filter(book => book.id !== id);
        displayBooks() 
    })

    card.append(titleElement, authorElement, pagesElement, readElement, deleteBtn, changeBtn);

    container.append(card);
    });

}

addBookToLibrary("El Principito", "Antoine de Saint-Exupéry", 96, true);
addBookToLibrary("Cien Años de Soledad", "Gabriel García Márquez", 417, false);
displayBooks();