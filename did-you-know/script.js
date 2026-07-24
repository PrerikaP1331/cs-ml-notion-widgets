const factElement = document.getElementById("fact");
const sourceElement = document.getElementById("source");
const titleElement = document.querySelector(".title");

const accentBar = document.getElementById("accent");
const card = document.getElementById("card");

const button = document.getElementById("newFactBtn");

const readMore = document.getElementById("readMore");

let previousIndex = -1;

/* ==========================================
   Category Titles
========================================== */

const titles = {

    "Artificial Intelligence": "🤖 AI Insight",

    "Machine Learning": "🧠 ML Fact",

    "Deep Learning": "🧠 Deep Learning",

    "Programming": "💻 Programming Trivia",

    "Computer Science": "💻 CS Trivia",

    "Computer History": "🕰️ Computing History",

    "Mathematics": "➗ Math Fact",

    "Statistics": "📊 Statistics Fact",

    "Cybersecurity": "🔐 Security Insight"

};

/* ==========================================
   Accent Colors
========================================== */

const colors = {

    "Artificial Intelligence":"#8B5CF6",

    "Machine Learning":"#3B82F6",

    "Deep Learning":"#EC4899",

    "Programming":"#10B981",

    "Computer Science":"#F59E0B",

    "Computer History":"#64748B",

    "Mathematics":"#EF4444",

    "Statistics":"#06B6D4",

    "Cybersecurity":"#DC2626"

};

/* ==========================================
   Random Fact
========================================== */

function randomFact(){

    let index;

    do{

        index = Math.floor(Math.random()*facts.length);

    }while(index===previousIndex);

    previousIndex=index;

    return facts[index];

}

/* ==========================================
   Animation
========================================== */

function animateOut(){

    card.style.transform="translateY(-4px)";

    [titleElement,factElement,sourceElement].forEach(el=>{

        el.style.opacity="0";
        el.style.transform="translateY(12px)";

    });

}

function animateIn(){

    card.style.transform="translateY(0)";

    [titleElement,factElement,sourceElement].forEach(el=>{

        el.style.opacity="1";
        el.style.transform="translateY(0)";

    });

}

/* ==========================================
   Display
========================================== */

function displayFact(){

    animateOut();

    setTimeout(()=>{

        const item=randomFact();

        titleElement.textContent =
            titles[item.category] || "💡 Did You Know?";

        factElement.textContent=item.fact;

        sourceElement.textContent=
            `${item.source} • ${item.year}`;

        accentBar.style.background=
            colors[item.category] || "#3B82F6";

        if(item.link){

            readMore.style.display="inline-block";
            readMore.href=item.link;

        }

        else{

            readMore.style.display="none";

        }

        animateIn();

    },220);

}

/* ==========================================
   Events
========================================== */

button.addEventListener("click",displayFact);

window.addEventListener("DOMContentLoaded",displayFact);