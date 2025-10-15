let userInputEl = document.getElementById("searchInput");
let displayResultEl = document.getElementById("searchResults");
let spinnerEl = document.getElementById("spinner");


function appendTheBook(book, container) {
    let {
        title,
        author,
        imageLink
    } = book;

    let BookEl = document.createElement("div");
    BookEl.classList.add("col-6", "col-md-4", "col-lg-3", "text-center", "mb-3", "mt-3");

    let imageEl = document.createElement("img");
    imageEl.classList.add("displayBook");
    imageEl.src = imageLink;
    BookEl.appendChild(imageEl);

    let authorEl = document.createElement("p");
    authorEl.textContent = author;
    authorEl.classList.add("BookContainer");
    BookEl.appendChild(authorEl);

    container.appendChild(BookEl);
}

function displayResults(searchResults) {
    spinnerEl.classList.add("d-none");
    displayResultEl.classList.remove("d-none");

    const rowEl = document.createElement("div");
    rowEl.classList.add("row");

    let headingEl = document.createElement('h1');
    if (searchResults.length === 0) {
        headingEl.textContent = 'No results found';
    } else {
        headingEl.textContent = 'Popular Books';
        for (let book of searchResults) {
            appendTheBook(book, rowEl);
        }

    }
    displayResultEl.appendChild(headingEl);
    displayResultEl.appendChild(rowEl);
}

function getDetails(event) {
    if (event.key === "Enter") {
        spinnerEl.classList.remove("d-none");
        displayResultEl.classList.add("d-none");
        let userInput = userInputEl.value;
        let url = "https://apis.ccbp.in/book-store?title=" + userInput;

        let options = {
            method: "GET"
        };

        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {

                displayResults(jsonData.search_results);
                console.log(jsonData.search_results);
            });
    }
}



userInputEl.addEventListener("keydown", getDetails);