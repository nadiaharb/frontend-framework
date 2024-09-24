import { initializeStore } from "pmk-nh-framework/src/core/stateManager";

export function SetAppStore(){
 //those values will be saved in local storage
let initialState = { 
    todo: [], 
   fact:"", //cat fact to demonstrate httpClient getting data from external api
   showTestComponent:true,
   textContent:"Hello", 
   editingIndex:null, 
   editedTodo: "", 
   startIndex:0,  //lazy dropdown
   endIndex:20   //lazy dropdown
};
initializeStore(initialState);
}

