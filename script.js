const library = [];

function Book(id,title,author,pages){
    this.id = id
    this.title = title;
    this.author = author;
    this.pages = pages;
};

Book.prototype.getInfo = function (){
        return `${this.title} by ${this.author}, ${this.pages} pages`
    };

function checkDataExists(){
    no_of_books = library.length;

    if (no_of_books > 0){

        const para = document.querySelector("body > p")
        if (para){
            para.remove()
        }

        const table = document.querySelector("table")
        if (table){
            const row = document.createElement("tr");    
            row.className = "row";
            table.append(row);
            
            for (let j = 1; j<=4; j++){
                const cell= document.createElement("td");
                cell.className = "cell";
                row.append(cell)
            };
            updateTable(table)
            
        }
        else{
            
            const table = createTable(no_of_books,4)
            displayTable(table);
            const delete_book = document.querySelector(".table") 
            delete_book.addEventListener("click",removeBook)
        }
    }

    else {
        const table = document.querySelector("table")
        if (table){
            table.remove()
        }
        const para = document.createElement("p") 
        para.textContent = "No Books Available"
        para.style = "text-align:center; font-size:18px";
        document.body.append(para)
    }
}

function addBook(event){

    const title = event.target.form[0].value
    const author = event.target.form[1].value
    const pages = event.target.form[2].value

    addBookToLibrary(title,author,pages)

    event.preventDefault();
    checkDataExists();

}

function addBookToLibrary(title,author,pages) {
    const id = crypto.randomUUID();
    const book = new Book(id,title,author,pages);
    library.push(book);
};

function createTable(rows,columns){
    const table = document.createElement("table");
    table.className = "table";
    document.body.append(table);

    for (let i = 1; i<=rows+1; i++){
         
        const row = document.createElement("tr");    
        row.className = "row";
        table.append(row);
        
        for (let j = 1; j<=columns; j++){
            if (i==1){
                const cell = document.createElement("th");  
                cell.className = "cell header";
                row.append(cell);  
            } 
            else{
                const cell= document.createElement("td");
                cell.className = "cell";
                row.append(cell)
            }
        };
    };
    return table

};

function updateTable(table){
    const row = table.lastChild;
    let cells = row.cells;
    let book = library[library.length-1]

    for(let j = 0; j<cells.length;j++){
        let cell = cells[j]

        row.setAttribute("data-id",book.id)
        if(j==0){
            cell.textContent = book.title;
        }
        if(j==1){
            cell.textContent = book.author;
        }
        if(j==2){
            cell.textContent = book.pages;
        }
        if(j==3){
            const delete_button = document.createElement("button")
            delete_button.textContent = "delete"
            delete_button.className = "delete-btn btn"
            cell.append(delete_button)
        }
    }
}

function displayTable(table){

    const rows = table.childNodes;

    for (let i = 0; i<rows.length;i++){
        let cells = rows[i].cells;
        let book = library[i-1]
        for(let j = 0; j<cells.length;j++){
            let cell = cells[j]
            if (i==0){
                if(j==0){
                    cell.textContent = "Title";
                }
                if(j==1){
                    cell.textContent = "Author";
                }
                if(j==2){
                    cell.textContent = "Pages";
                }
                if(j==3){
                    cell.textContent = "Actions";
                }
            }

            else{
                rows[i].setAttribute("data-id",book.id)
                if(j==0){
                    cell.textContent = book.title;
                }
                if(j==1){
                    cell.textContent = book.author;
                }
                if(j==2){
                    cell.textContent = book.pages;
                }
                if(j==3){
                    const delete_button = document.createElement("button")
                    delete_button.textContent = "delete"
                    delete_button.className = "delete-btn btn"
                    cell.append(delete_button)
                }
            }
        }
    }
            
};

function removeBook(event){
    if(event.target.nodeName === "BUTTON"){
        const row = event.target.parentNode.parentNode
        row.remove()
        const book_id = row.dataset.id
        const index = library.findIndex(book=>book.id == book_id)
        if (index > -1) {
            library.splice(index, 1);
        }
    }
    if (library.length <= 0){
        checkDataExists()
    }
}

addBookToLibrary("Harry Potter","J.K Rowling","298");
addBookToLibrary("Pride and Prejudice","Jane Austen","368");
addBookToLibrary("A Suitable Boy","Vikram Seth","1349");
addBookToLibrary("The Alchemist","Paulo Coelho","192");
// addBookToLibrary("Anna Karenina","Leo Tolstoy","817");

checkDataExists()

const add_book = document.querySelector(".add-book")
add_book.addEventListener("click",addBook)

const delete_book = document.querySelector(".table") 
delete_book.addEventListener("click",removeBook)