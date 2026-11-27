const parentElement = document.querySelector("#addElement");
const createDiv = document.querySelector("#createDiv");
const createSpan = document.querySelector("#createSpan");
const createPara = document.querySelector("#createPara");
const createBtn = document.querySelector("#createBtn");
const forDivs = document.querySelector("#forDivs");
const forSpans = document.querySelector("#forSpans");
const forParas = document.querySelector("#forParas");
const forBns = document.querySelector("#forBtns");

console.log(addElement);
console.log(createDiv);
console.log(createSpan);
console.log(createPara);

let elementCreator = (element) => {
    return () => {
        let childElement = document.createElement(element);
        childElement.textContent = ` Hello I'm a new ${element}`;
        switch (element) {
            case element = "div":
                return forDivs.appendChild(childElement);
            case element = "span":
                return forSpans.appendChild(childElement);
            case element = "p":
                return forParas.appendChild(childElement);
            case element = "button":
                return forBns.appendChild(childElement);
            default:
                return "Welcome in my world";      
        }
    }
}

createDiv.onclick = elementCreator("div");
createSpan.onclick = elementCreator("span");
createPara.onclick = elementCreator("p");
createBtn.onclick = elementCreator("button");
