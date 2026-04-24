import { header, main, footer, CreateElement } from "./helperFunctions.js";

export function Init() {
    // HEADER
    CreateElement("h1", header, {
        innerText: "h1 h1 h1 h1 h1 h1 h1",
    });
    // MAIN
    CreateElement("button", main, {
        innerText: "BUTTON",
        onclick: buttonOnClick,
    });
    CreateElement("a", main, {
        href: "https://github.com/mathiaskodehode/",
        target: "_blank",
        innerText: "click here",
    });
    CreateElement("img", main, {
        src: "https://upload.wikimedia.org/wikipedia/commons/a/ab/Official_CSS_Logo.svg",
        alt: "css logo",
        id: "image",
    });
    // FOOTER
    CreateElement("p", footer, {
        innerText: "footer footer footer footer footer footer",
    });
}

function buttonOnClick() {
    let wow = CreateElement("p", main, { innerText: "WOW!!", id: "rotate" });
    setTimeout(() => {
        wow.remove();
    }, 1000);

    
}
