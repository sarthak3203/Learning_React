import "./styles/App.css";
import AppName from "./Components/AppName";
import AddToDo from "./components/AddToDo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import TodoItemsContextProvider, { TodoItemsContext } from "./store/todo-items-store";

function App() {

  return (

    <TodoItemsContextProvider>
      < center class="to-do-container" >
        <AppName />
        <AddToDo></AddToDo>
        <WelcomeMessage></WelcomeMessage>
        <TodoItems></TodoItems>
      </center >
    </TodoItemsContextProvider> //here all the logic of APP component is passed inside <TodoItemsContextProvider> as children.
  );
}
export default App;