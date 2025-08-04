import { useContext } from "react";
import { MdDelete } from "react-icons/md"; //importing icon from react icon library
import { TodoItemsContext } from "../store/todo-items-store";
function TodoItem({ todoDate, todoName }) {
  const { deleteItem } = useContext(TodoItemsContext)
  return (
    <div class="container">
      <div class="row kg-row">
        <div class="col-6">
          {todoName}
        </div>
        <div class="col-4">
          {todoDate}
        </div>
        <div class="col-2">
          <button type="button" class="btn btn-danger kg-button" onClick={() => deleteItem(todoName)}><MdDelete />  {/*<MdDelete /> is an icon component used from react icon library */}</button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem;