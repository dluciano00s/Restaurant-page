console.log('Hello comrade');

import loadHome from "./home";
import loadMenu from "./menu";
import loadContact from "./contact";

const content = document.getElementById("content");

function clearContent() {
    content.textContent = "";
}

loadHome();

const homeBtn = document.getElementById("home-btn");
const menuBtn = document.getElementById("menu-btn");
const contactBtn = document.getElementById("contact-btn");

homeBtn.addEventListener("click", () => {
    clearContent();
    loadHome();
});

menuBtn.addEventListener("click", () => {
    clearContent();
    loadMenu();
});

contactBtn.addEventListener("click", () => {
    clearContent();
    loadContact();
});

