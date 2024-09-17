


//this function used for initial render 
export function mount($node, $target) {
    // $node is the new element to be mounted
    // $target is the current root element
    $target.innerHTML = '';  // Clear the content of the target element
    $target.appendChild($node); // Append the new node to the root element
    return $node;  // Return the newly mounted node
}