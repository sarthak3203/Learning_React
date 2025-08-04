import TodoItem from "./TodoItem";
function TodoItems({ todoItems }) {
  return (
    <div className="items-container">
      {todoItems.map((item) => (
        <TodoItem key={item} todoName={item.name} todoDate={item.dueDate}></TodoItem>
      ))}
    </div>
  );

};
export default TodoItems;