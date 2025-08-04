import { useRef } from "react";
import { useContext } from "react";
import { TodoItemsContext } from "../store/todo-items-store";
import { IoIosAddCircle } from "react-icons/io"; //importing icons from react library

function AddToDo() {
  const { addNewItem } = useContext(TodoItemsContext)
  const todoNameElement = useRef();
  const dueDateElement = useRef();

  const handleAddButtonClicked = (event) => {
    event.preventDefault(); //prevent the default behaviour of form of refreshing page and sending data to server
    const todoName = todoNameElement.current.value;
    const dueDate = dueDateElement.current.value;
    addNewItem(todoName, dueDate)
    todoNameElement.current.value = ("")
    dueDateElement.current.value = ("") //clears the input field once add is pressed after adding the todo and date
  }
  return (
    <div class="container">
      <form class="row kg-row" onSubmit={handleAddButtonClicked}>
        <div class="col-6">
          <input type="text" ref={todoNameElement} placeholder="Enter todo here" />
        </div>
        <div class="col-4">
          <input type="date" ref={dueDateElement} />
        </div>
        <div class="col-2">
          <button type="submit" class="btn btn-success kg-button" ><IoIosAddCircle />  {/*<IoIosAddCircle /> is the component for using add button */} {/*no listener is passed to button as the listener is given directly to form i.e., father of button*/} {/*button is by default of type submit, so no need to mention also*/}
          </button>

        </div>
      </form>
    </div>
  );
}
export default AddToDo;

/*Controlled Components:
By setting the value prop of the <input> elements to todoName and dueDate, you ensure that the input fields reflect the current state. When the state is cleared (set to ""), the input fields are cleared as well.

Uncontrolled vs Controlled:
Without the value prop, the input elements are uncontrolled, meaning React doesn't manage their value directly. Adding value makes them controlled components, syncing their value with the React state.

This ensures that your inputs behave as expected, clearing their content when the state is reset.*/