import { createElement } from "./dom";

export  function Input({ id, value, onInput, placeholder, type = 'text', style }) {
    return createElement('input', {
        attrs: {
            props: { id, value, placeholder, type, style },
            events: { onInput }
        }
    });
}


export function Button({ id, onClick, children, style }) {
    return createElement('button', {
      attrs: {
        props: { id, style },
        events: { onClick }
      },
      children: [children]
    });
  }

  export function Label({ forId, children, style }) {
    return createElement('label', {
        attrs: {
            props: { htmlFor: forId, style }
        },
        children: [children]
    });
}

export function Form({ id, onSubmit, children, style }) {
    return createElement('form', {
        attrs: {
            props: { id, style },
            events: { onSubmit }
        },
        children
    });
}


export function Div({ id, children, style }) {
    return createElement('div', {
        attrs: {
            props: { id, style }
        },
        children
    });
}
