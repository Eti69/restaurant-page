import {DOM_creator} from './helperFunctions.js';
import homePageImage from '../imgs/homePageImage.jpg';
import "../css/home.css";

export function initHome(){
    const content = document.querySelector("#content");
    DOM_creator("img", content, "bg-image", homePageImage, "restaurant interior");
    DOM_creator("div", content, "textContainer");
    const textContainer = document.querySelector(".textContainer");
    DOM_creator("span", textContainer, "main", null, null, "Taste of India");
    DOM_creator("span", textContainer, "subMain", null, null, "Fine Dining Restaurant");


    console.log(content);



}
