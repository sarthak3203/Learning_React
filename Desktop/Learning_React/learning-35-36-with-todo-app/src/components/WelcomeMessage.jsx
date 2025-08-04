import { useContext } from "react";
import styles from "./WelcomeMessage.module.css"
import { TodoItemsContext } from "../store/todo-items-store";
function WelcomeMessage() {


  //const contextObj = useContext(TodoItemsContext);
  //const todoItems = contextObj.todoItems;
  //NEW VERSION IS BELOW
  const { todoItems } = useContext(TodoItemsContext); //destructuring i.e, taking out todoItems of object into todoItems.
  return (todoItems.length === 0 && <p className={styles.welcome}>No tasks pending, Enjoy your Day!</p>);
}
export default WelcomeMessage;