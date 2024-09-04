//test event delegation, prevent default
import { createElement } from "./dom";
function TestComponent() {
    return createElement('div', {
        attrs: {
            props: { id: 'test-div' },
            events: {
                onClick: () => console.log('Div clicked'),
                onInput: () => console.log('Input event'),
                onSubmit: () => console.log('Form submitted')
            }
        },
        children: [
            createElement('button', {
                attrs: {
                    props: { id: 'test-button' },
                    events: {
                        onClick: () => console.log('Button clicked')
                    }
                },
                children: ['Click Me']
            }),
            createElement('input', {
                attrs: {
                    props: { id: 'test-input' }
                }
            }),
            createElement('form', {
                attrs: {
                    props: { id: 'test-form' },
                    events: {
                        onSubmit: (e) => {
                            e.preventDefault(); // Prevent default form submission
                            console.log('Form submit prevented');
                        }
                    }
                },
                children: [
                    createElement('input', { attrs: { props: { name: 'test-input' } } })
                ]
            })
        ]
    });
}


function ParentComponent() {
    return createElement('div', {
        attrs: {
            props: { id: 'parent-div' },
            events: {
                onClick: () => console.log('Parent div clicked')
            }
        },
        children: [
            createElement('button', {
                attrs: {
                    props: { id: 'child-button' },
                    events: {
                        onClick: () => console.log('Child button clicked')
                    }
                },
                children: ['Click Me']
            })
        ]
    });
}


export function testElementCreation() {
    const testElement = createElement('div', {
        attrs: {
            props: { id: 'test-element', class: 'test-class' }
        },
        children: [
            createElement('span', {
                attrs: {
                    props: { id: 'test-span' }
                },
                children: ['Hello World']
            })
        ]
    });

    // Append test element to the body
    document.body.appendChild(testElement);

    // Check if the element exists
    const createdElement = document.getElementById('test-element');
    if (createdElement) {
        console.log('Element created successfully:', createdElement);
    } else {
        console.error('Element creation failed');
    }
}


export function testNestedElements() {
    const nestedElement = createElement('div', {
        attrs: {
            props: { id: 'nested-container', class: 'nested-class' }
        },
        children: [
            createElement('div', {
                attrs: {
                    props: { id: 'parent-div', class: 'parent-class' }
                },
                children: [
                    createElement('h1', {
                        attrs: {
                            props: { id: 'header', class: 'header-class' }
                        },
                        children: ['Header']
                    }),
                    createElement('p', {
                        attrs: {
                            props: { id: 'paragraph', class: 'paragraph-class' }
                        },
                        children: ['This is a nested paragraph.']
                    })
                ]
            })
        ]
    });

    // Append nested element to the body
    document.body.appendChild(nestedElement);

    // Check if nested elements exist
    const container = document.getElementById('nested-container');
    const parentDiv = document.getElementById('parent-div');
    const header = document.getElementById('header');
    const paragraph = document.getElementById('paragraph');

    if (container && parentDiv && header && paragraph) {
        console.log('Nested elements created successfully');
    } else {
        console.error('Nested elements creation failed');
    }
}


//reusable component example
export function Button({ id, onClick, children, style }) {
    return createElement('button', {
      attrs: {
        props: { id, style },
        events: { onClick }
      },
      children: [children]
    });
  }