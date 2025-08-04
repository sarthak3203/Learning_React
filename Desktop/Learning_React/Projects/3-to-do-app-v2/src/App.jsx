import "./styles/App.css";
import AppName from "./Components/AppName";
import AddToDo from "./components/AddToDo";
import TodoItems from "./components/TodoItems";


function App() {
  const todoItems = [{
    name: "Buy Milk",
    dueDate: "14-1-25",
  },
  {
    name: "Go To College",
    dueDate: "14-1-25",
  },
  {
    name: "Drink Water",
    dueDate: "14-1-25",
  },
  ];
  return (
    <center class="to-do-container">

      <AppName />
      <AddToDo></AddToDo>
      <TodoItems todoItems={todoItems}></TodoItems>
    </center>
  );
}
export default App;