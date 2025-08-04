import "./styles/App.css";
import AppName from "./Components/AppName";
import AddToDo from "./components/AddToDo";
import TodoItem from "./components/TodoItem";
import TodoItem2 from "./components/TodoItem2";


function App() {
  return (
    <center class="to-do-container">

      <AppName />
      <div className="items-container">
        <AddToDo></AddToDo>
        <TodoItem></TodoItem>
        <TodoItem2></TodoItem2>
      </div>
    </center>
  );
}
export default App;