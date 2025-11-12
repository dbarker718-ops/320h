import { useReducer, useState } from "react";
function App() {
  const [newTodo, setNewTodo] = useState("");
  const [saveTodo, setSaveTodo] = useState("");
  const initialState = [
    {
      userId: 1,
      id: 1,
      title: "delectus aut autem",
      completed: false,
      isEditing: false
    },
    {
      userId: 1,
      id: 2,
      title: "quis ut nam facilis et officia qui",
      completed: false,
      isEditing: false
    },
  ];
  function todoReducer(state, action) {
    switch (action.type) {
      case "add_todo":
        const newTodo = {
          id: Date.now(),
          title: action.title,
          completed: false,
          isEditing: false
        };
        return [newTodo, ...state];
        case "toggle_todo":
          return state.map((item) =>
             item.id === action.id
             ? {...item, completed: !item.completed}
             :item
          );
        case "delete_todo":
          return state.filter((item)=>(
            item.id !== action.id
          ))
        case "edit_todo":
            return state.map((item)=>(
              item.id === action.id
              ? {...item, isEditing: true}
              : { ...item, isEditing: false }
            ))
        case "save_todo":
          return state.map((item)=>(
            item.id === action.id
            ? {...item, title: action.title, isEditing: false}
            : item
          ))
      default:
        return state;
    }
  }
  const [todo, dispatch] = useReducer(todoReducer, initialState);
  return (
    <>
      <h1>Create Todo List</h1>
      <input value = {newTodo} onChange={(e)=> setNewTodo (e.target.value)} placeholder="Add task"></input>{" "}
      <button onClick={() => {dispatch({ type: "add_todo", title: newTodo }); setNewTodo("")}}>
        Add
      </button>
      {todo.map((todo) => (
        <p key={todo.id}>
          <input type = "checkbox" onChange={()=>dispatch({ type: "toggle_todo", id: todo.id })}/> {todo.title}{" "}
          {todo.isEditing ?
            <>
                <input value={saveTodo} onChange={(e) => setSaveTodo(e.target.value)}></input>{" "}
                <button onClick = {()=> {dispatch({type: "save_todo", id: todo.id, title: saveTodo}); setSaveTodo("")}}>Save</button>
            </>
          :
            <>
              <button onClick = {()=> dispatch({type: "edit_todo", id: todo.id})}>Edit</button>{" "}
              <button onClick = {() => dispatch({type: "delete_todo", id: todo.id})} disabled = {todo.completed ? false : true}>Delete</button>
            </>
          }
       </p>
      ))}
    </>
  );
}
export default App;
