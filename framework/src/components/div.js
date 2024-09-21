import { createElement } from "../dom/createElem"

export function Div({ id, children, style }) {
    return createElement('div', {
        attrs: {
            props: { id, style }
        },
        children: Array.isArray(children) ? children : [children]
    });
}