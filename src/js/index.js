console.log("index js running")

import {initHome} from "./home.js";
import {initMenu} from "./menu.js"
import "../css/header.css"
import "../css/root.css"

const homeButton = document.querySelector(".homeButton");
const aboutButton = document.querySelector(".aboutButton");
const menuButton = document.querySelector(".menuButton");

const content = document.querySelector("#content");

document.addEventListener('DOMContentLoaded', () => {
    initHome();
})


menuButton.addEventListener("click", () => {
    content.replaceChildren();
    document.body.removeAttribute("class");
    document.body.classList.add("menu");
    document.documentElement.style.setProperty("--textColor", "#734128")
    initMenu();
})

homeButton.addEventListener("click", () => {
  content.replaceChildren();
  document.body.removeAttribute("class");
  document.body.classList.add("home");
  document.documentElement.style.setProperty("--textColor", "#ffffff");
  initHome();

})