import React, { useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import "./index.css";

function App() {

  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");
  const [showFinshed, setshowFinshed] = useState(true);

  useEffect(() => {
    let todoString = localStorage.getItem("todos");

    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"));
      setTodos(todos);
    }
  }, []);

  const saveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  const toggleFinshed = () => {
    setshowFinshed(!showFinshed);
  }

  // useEffect(() => {
  //   let todoString = localStorage.getItem("todos");

  //   if (todoString) {
  //     let todos = JSON.parse(todoString);
  //     setTodos(todos);
  //   }
  // }, []);

  // useEffect(() => {
  //   if (todos.length > 0) {
  //     localStorage.setItem("todos", JSON.stringify(todos));
  //   }
  // }, [todos]);

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
    setTodo("");
    saveToLS();
  }

  const handleChange = (e) => {
    setTodo(e.target.value);
  }

  const handleCheckBox = (e) => {
    let id = e.target.name;

    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    })

    setTodos(updatedTodos);
    saveToLS();

    // let index = todos.findIndex((item) => {
    //   return item.id === id;
    // })

    // let newTodos = [...todos];
    // newTodos[index].isCompleted = !newTodos[index].isCompleted;
    // setTodos(newTodos);
  }

  const handleDelete = (id) => {
    const newTodos = todos.filter((item) => {
      return item.id !== id;
    })
    setTodos(newTodos);
    saveToLS();
  }

  const handleEdit = (id) => {
    const editTodos = todos.filter((item) => {
      return item.id === id;
    })

    setTodo(editTodos[0].todo);

    const newTodos = todos.filter((item) => {
      return item.id !== id;
    })
    setTodos(newTodos);
    saveToLS();
  }

  return (
    <>
      <Navbar />
      <div className="md:container md:mx-auto mx-3 my-4 bg-violet-200 min-h-[80vh] md:w-[35%] py-5 px-3 rounded-md" >

        <div className="add-todo">
          <h1 className="font-bold text-2xl text-center">iTask - Manage your ToDos at one place</h1>
          <h1 className="text-xl font-bold my-2">Add a ToDo</h1>
          <div className="input-content flex gap-2">
            <input onChange={handleChange} className=" bg-white w-full rounded-2xl px-4 py-1" placeholder="Enter Task..." type="text" value={todo} />
            <button onClick={handleAdd} disabled={todo.length <= 3} className="bg-violet-900 hover:bg-violet-950 disabled:bg-violet-800 text-white px-1 py-0.5 rounded-sm cursor-pointer">Add</button>
          </div>
        </div>

        <div className="your-todos my-3">
          <input className="my-4" onChange={toggleFinshed} type="checkbox" checked={showFinshed} /> Show Finshed
          <div className="h-[1px] w-[90%] bg-black opacity-15 mx-auto my-2"></div>
          <h1 className="text-xl font-bold">Your ToDos</h1>

          {todos.length === 0 && <div className="m-5">No Todos to Display.</div>}
          {todos.map((item) => {
            return (showFinshed || !item.isCompleted) && (
              <div key={item.id} className="flex my-2 justify-between">
                <div className="flex gap-5">
                  <input onChange={handleCheckBox} name={item.id} type="checkbox" checked={item.isCompleted} />
                  <div className={item.isCompleted ? "line-through" : ""}>
                    {item.todo}
                  </div>
                </div>

                <div className="todo-btns flex h-full">
                  <button onClick={() => { handleEdit(item.id) }} className="bg-violet-900 hover:bg-violet-950 text-white px-1 py-0.5 rounded-sm cursor-pointer mx-1"><FaEdit /></button>
                  <button onClick={() => { handleDelete(item.id) }} className="bg-violet-900 hover:bg-violet-950 text-white px-1 py-0.5 rounded-sm cursor-pointer mx-1"><MdDelete /></button>
                </div>
              </div>
            )
          })}
        </div>
      </div >
    </>
  )
}

export default App;