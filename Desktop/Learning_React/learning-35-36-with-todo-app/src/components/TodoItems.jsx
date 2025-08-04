import { useContext } from "react";
import TodoItem from "./TodoItem";
import { TodoItemsContext } from "../store/todo-items-store";

function TodoItems({ onDeleteClick }) {

  //const contextObj = useContext(TodoItemsContext);
  //const todoItems = contextObj.todoItems;
  //NEW VERSION IS BELOW
  const { todoItems } = useContext(TodoItemsContext); //destructuring i.e, taking out todoItems of object into todoItems.

  return (
    <div className="items-container">
      {todoItems.map((item) => (
        <TodoItem
          key={item.name}
          todoName={item.name}
          todoDate={item.dueDate}
        />
      ))}
    </div>
  );
}

export default TodoItems;
