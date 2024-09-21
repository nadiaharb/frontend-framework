import { createElement } from "../dom/createElem"

export function Label({ forId, children, style }) {
    return createElement('label', {
        attrs: {
            props: { htmlFor: forId, style }
        },
        children: Array.isArray(children) ? children : [children]
    });
}