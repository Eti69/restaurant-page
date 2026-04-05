import "../css/menu.css"
import {DOM_creator} from './helperFunctions.js';
import PaneerImage from "../imgs/paneer.jpg";
import NaanImage from "../imgs/naan.jpg";


export function initMenu(){

    const content = document.querySelector("#content");
    DOM_creator("div", content, "menu-container",null,null,null);
    const menuContainer = document.querySelector(".menu-container");

    DOM_creator("div",menuContainer,"menu-items");
    DOM_creator("div", menuContainer, "image-container");
    const imgContainer = document.querySelector(".image-container");
    DOM_creator("img", imgContainer, "placeholder", PaneerImage);
    DOM_creator("img",imgContainer,"placeholder",NaanImage);
    const menuItems = document.querySelector(".menu-items");
    DOM_creator("h1", menuItems, "title", null, null, "Menu");
    
    

    const menu = {"Naan": "$10.00", "Paneer": "$4.99", "Butter Chicken": "$12.00", "Biryani" : "5.00"};

    for(let [item,price] of Object.entries(menu)){

        const menuEntry = DOM_creator("div", menuItems, "menu-entry");
        DOM_creator("h1", menuEntry, "menu-item",null,null, item);
        DOM_creator("h1", menuEntry, "price", null,null,price);


    }
    
    



}