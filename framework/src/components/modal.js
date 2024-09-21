import { createElement } from "../dom/createElem"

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
                children: Array.isArray(content) ? content : [content]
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
