import { createContext } from "react";
import { useReducer } from "react";

export const TodoItemsContext = createContext({
  todoItems: [],
  addNewItem: () => { },
  deleteItem: () => { },
});

const todoItemsReducer = (currTodoItems, action) => { //taking current todoitems and action
  let newTodoItems = currTodoItems;
  if (action.type === "NEW_ITEM") { //checking the type of action wwhich is given to it
    newTodoItems = [...currTodoItems, {
      name: action.payload.itemName,
      dueDate: action.payload.itemDueDate,
    }]; //modifying new Items
  }
  else if (action.type === "DELETE_ITEM") {
    newTodoItems = currTodoItems.filter((item) => item.name !== action.payload.itemName);
  }
  return newTodoItems;
}
//we can write this above function in seperate file also, this above part is the main part of useReducer hook which modifies the state on the basis of action given to it.




const TodoItemsContextProvider = ({ children }) => { //it is taking everthing as children which was passed inside it in APP component

  const [todoItems, dispatchTodoItems] = useReducer(todoItemsReducer, []);
  //todoItemsReducer is the main function which takes action and current todo items and on the basis of action, modifies the current todo items
  //dispatchTodoItems dispatch or send the action to todoItemsReducer
  //todoItems is the array of todo items which is initialized as empty

  const addNewItem = (itemName, itemDueDate) => {
    const newItemAction = {
      type: "NEW_ITEM", //type of action
      payload: { //payload is the compulsory object which passes the data
        itemName,
        itemDueDate,
      },
    };
    dispatchTodoItems(newItemAction); //passes the action to the main manager i.e, todoItemsReducer
  };

  const deleteItem = (todoItemName) => {
    const deleteItemAction = {
      type: "DELETE_ITEM",
      payload: {
        itemName: todoItemName,
      },
    };
    dispatchTodoItems(deleteItemAction);
  };


  return (


    /* <TodoItemsContext.Provider value={{
       todoItems: todoItems,
       addNewItem: addNewItem,
       deleteItem: deleteItem,
     }} > provides todoItems state and methods as a context to all
      If key and value is same, write it as written below*/
    <TodoItemsContext.Provider value={{
      todoItems,
      addNewItem,
      deleteItem,
    }} >
      {children} {/*indirectly pasting everything which was passed inside <TodoItemsContextProvider> in the App Component. therefore wrapping everything inside Provider as provider only will pass the things stored in the context store to the different components*/}
    </TodoItemsContext.Provider>
  );

}

export default TodoItemsContextProvider;