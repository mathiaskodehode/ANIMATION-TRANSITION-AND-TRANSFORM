export const header = document.querySelector("header") ?? CreateElement("header");
export const main = document.querySelector("main") ?? CreateElement("main");
export const footer = document.querySelector("footer") ?? CreateElement("footer");

export function CreateElement(tag, parent = null, options = {}) {
    const element = document.createElement(tag);
    if (parent instanceof HTMLElement) {
        parent.appendChild(element);
    } else {
        document.body.appendChild(element);
    }
    Object.entries(options).forEach(kvp => {
        element[kvp[0]] = kvp[1];
    });
    return element;
}
