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
 // Modal Component
export function Modal({ isVisible, title, content, onSave, onCancel }) {
    if (!isVisible) {
        return null; // Render nothing if the modal is not visible
    }

    // Modal Overlay
    const overlay = createElement('div', {
        attrs: {
            props: { class: 'modal-overlay' }
        }
    });

    // Modal Content
    const modalContent = createElement('div', {
        attrs: {
            props: { class: 'modal-content' }
        },
        children: [
            createElement('h2', {
                attrs: { props: { class: 'modal-title' } },
                children: [title]
            }),
            createElement('div', {
                attrs: { props: { class: 'modal-body' } },
                children: [content]
            }),
            createElement('div', {
                attrs: { props: { class: 'modal-footer' } },
                children: [
                    createElement('button', {
                        attrs: {
                            props: { class: 'modal-save-button' },
                            events: { onClick: onSave }
                        },
                        children: ['Save']
                    }),
                    createElement('button', {
                        attrs: {
                            props: { class: 'modal-cancel-button' },
                            events: { onClick: onCancel }
                        },
                        children: ['Cancel']
                    })
                ]
            })
        ]
    });

    return createElement('div', {
        attrs: { props: { class: 'modal-container' } },
        children: [overlay, modalContent]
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
