import { createElement } from "../dom/createElem"

export function Button({ id, onClick, children, style }) {
  return createElement('button', {
    attrs: {
      props: { id, style },
      events: { onClick }
    },
    children: Array.isArray(children) ? children : [children]
  });
}