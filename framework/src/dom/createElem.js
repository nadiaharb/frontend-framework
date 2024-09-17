// It takes a tagName to specify the HTML element type ( 'div', 'span') and an 
//optional object containing attrs (props:(for example id, class,etc) and events(onClick, onSubmit...))
// and children (nested child elements).
// It returns an object representing the virtual DOM structure, including 
//the element type, attributes, and children, 
//which can then be used for rendering or updating the actual DOM.
export  function createElement(tagName, {attrs={},children=[]}={}){
    // console.log(tagName, attrs, children, "create")
     return {
         tagName,
         attrs,
         children,
     }
 }
 