import { createElement } from "../dom/createElem"

export  function Input({ id, value, onInput, placeholder, type = 'text', style }) {
    return createElement('input', {
        attrs: {
            props: { id, value, placeholder, type, style },
            events: { onInput }
        }
    });
}
