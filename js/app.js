import { searchGames, getGames } from './api.js';
import { showGames } from './ui.js';

let currentPage = 1;
let pagination = null;

document.addEventListener("DOMContentLoaded", async () => {

    const topicSave = localStorage.getItem("topic") || "dark";
    document.body.classList.add(topicSave);

    const btnTheme = document.getElementById("toggleTopic");
    if (btnTheme) {
        btnTheme.textContent = topicSave === "dark" ? "Modo oscuro" : "Modo claro";
    }

    pagination = document.getElementById("pagination");

    const btnPrev = document.getElementById("prevPage");
    const btnNext = document.getElementById("nextPage");

    const btnSearch = document.getElementById("btnsearch");
    const inputSearch = document.getElementById("search");

    const btnThemeGlobal = document.getElementById("toggleTopic");


    await loadGames(1);

    btnPrev?.addEventListener("click", async () => {
        if (currentPage > 1) {
            await loadGames(currentPage - 1);
        }
    });

    btnNext?.addEventListener("click", async () => {
        await loadGames(currentPage + 1);
    });

    btnSearch?.addEventListener("click", async () => {
        const text = inputSearch.value;

        if (text.trim() === "") return;

        const games = await searchGames(text);
        showGames(games);

        if (pagination) pagination.innerHTML = "";
    });

    btnThemeGlobal?.addEventListener("click", () => {
        if (document.body.classList.contains("dark")) {
            document.body.classList.replace("dark", "light");
            localStorage.setItem("topic", "light");
            btnThemeGlobal.textContent = "Modo claro";
        } else {
            document.body.classList.replace("light", "dark");
            localStorage.setItem("topic", "dark");
            btnThemeGlobal.textContent = "Modo oscuro";
        }
    });
});

async function loadGames(page = 1) {
    const data = await getGames(page, 12);

    showGames(data.results);

    currentPage = page;

    const totalPages = Math.ceil(data.count / 12);

    renderPagination(totalPages);
}

function renderPagination(totalPages) {
    if (!pagination) return;

    pagination.innerHTML = "";

    const maxButtons = 5;
    let start = Math.max(1, currentPage - 2);
    let end = start + maxButtons - 1;

    if (end > totalPages) {
        end = totalPages;
        start = Math.max(1, end - maxButtons + 1);
    }


    //  Números de página
    for (let i = start; i <= end; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;

        if (i === currentPage) {
            btn.style.fontWeight = "bold";
            btn.style.background = "#444";
            btn.style.color = "white";
        }

        btn.addEventListener("click", () => loadGames(i));

        pagination.appendChild(btn);
    }
}

