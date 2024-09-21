import { createElement } from "../dom/createElem";

export function Paragraph({ id, children, style, className }) {
    return createElement('p', {
        attrs: {
            props: { id, style, className }
        },
        children: Array.isArray(children) ? children : [children]
    });
}
