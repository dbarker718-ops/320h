import { useReducer, useState } from "react";

function App() {
  const [newTodo, setNewTodo] = useState("");
  const initialState = [
    {
      userId: 1,
      id: 1,
      title: "delectus aut autem",
      completed: false,
    },
    {
      userId: 1,
      id: 2,
      title: "quis ut nam facilis et officia qui",
      completed: false,
    },
  ];
  function todoReducer(state, action) {
    switch (action.type) {
      case "add_todo":
        const newTodo = {
          id: Date.now(),
          title: action.title,
          completed: false,
        };
        return [newTodo, ...state];
      default:
        return state;
    }
  }
  const [todo, dispatch] = useReducer(todoReducer, initialState);

  return (
    <>
      <h1>Created A To-Do-List</h1>
      {todo.map((todo) => (
        
        <p key={todo.id}><input type = "checkbox"/> {todo.title} </p>
        
      ))}
<input value = {newTodo} onChange={(e)=> setNewTodo (e.target.value)} ></input>
      <button onClick={() => dispatch({ type: "add_todo", title: newTodo })}>
        {" "}
        Add{" "}
      </button>
    </>
  );
}

export default App;
