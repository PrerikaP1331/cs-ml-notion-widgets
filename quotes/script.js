const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const sourceElement = document.getElementById("source");

const accentBar = document.getElementById("accent");
const card = document.getElementById("card");

const button = document.getElementById("newQuoteBtn");

let previousIndex = -1;

/*
|--------------------------------------------------------------------------
| Accent Colors
|--------------------------------------------------------------------------
*/

const accentColors = [
    "#6D5EF8",
    "#4F46E5",
    "#0EA5E9",
    "#06B6D4",
    "#10B981",
    "#84CC16",
    "#F59E0B",
    "#F97316",
    "#EF4444",
    "#EC4899"
];

/*
|--------------------------------------------------------------------------
| Returns random quote without immediate repeat
|--------------------------------------------------------------------------
*/

function getRandomQuote() {

    let index;

    do {

        index = Math.floor(Math.random() * quotes.length);

    } while (index === previousIndex);

    previousIndex = index;

    return quotes[index];

}

/*
|--------------------------------------------------------------------------
| Generates deterministic accent color
|--------------------------------------------------------------------------
*/

function getAccent(author) {

    let hash = 0;

    for (let i = 0; i < author.length; i++) {

        hash += author.charCodeAt(i);

    }

    return accentColors[hash % accentColors.length];

}

/*
|--------------------------------------------------------------------------
| Animate Out
|--------------------------------------------------------------------------
*/

function animateOut() {

    quoteElement.style.opacity = "0";
    authorElement.style.opacity = "0";
    sourceElement.style.opacity = "0";

    quoteElement.style.transform = "translateY(12px)";
    authorElement.style.transform = "translateY(12px)";
    sourceElement.style.transform = "translateY(12px)";

    card.style.transform = "translateY(-4px)";

}

/*
|--------------------------------------------------------------------------
| Animate In
|--------------------------------------------------------------------------
*/

function animateIn() {

    quoteElement.style.opacity = "1";
    authorElement.style.opacity = "1";
    sourceElement.style.opacity = "1";

    quoteElement.style.transform = "translateY(0)";
    authorElement.style.transform = "translateY(0)";
    sourceElement.style.transform = "translateY(0)";

    card.style.transform = "translateY(0)";

}

/*
|--------------------------------------------------------------------------
| Display Quote
|--------------------------------------------------------------------------
*/

function displayQuote() {

    animateOut();

    setTimeout(() => {

        const quote = getRandomQuote();

        quoteElement.textContent = quote.text;

        authorElement.textContent = `— ${quote.author}`;

        sourceElement.textContent =
            `${quote.source} • ${quote.year}`;

        accentBar.style.background =
            getAccent(quote.author);

        animateIn();

    }, 220);

}

/*
|--------------------------------------------------------------------------
| Events
|--------------------------------------------------------------------------
*/

button.addEventListener("click", displayQuote);

window.addEventListener("DOMContentLoaded", displayQuote);