import { createElement } from "../dom/createElem"

export function Form({ id, onSubmit, children, style }) {
    return createElement('form', {
        attrs: {
            props: { id, style },
            events: { onSubmit }
        },
        children: Array.isArray(children) ? children : [children]
    });
}
