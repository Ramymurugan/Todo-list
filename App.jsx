import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import { useState } from "react";
import Addtask from "./assets/Addtask";
import Listtask from "./assets/Listtask";
import "./App.css";

function App() {
  const [listtodo, setListTodo] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <h2>To-do List</h2>
        <nav>
          <Link to="/Addtask">Add Task</Link>
          <Link to="/Listtask">List Task</Link>
        </nav>
        <Routes>
          <Route
            path="/Addtask"
            element={
              <Addtask
                listtodo={listtodo}
                setListTodo={setListTodo}
                editIndex={editIndex}
                setEditIndex={setEditIndex}
                isEditing={isEditing}
                setIsEditing={setIsEditing}
              />
            }
          />
          <Route
            path="/Listtask"
            element={
              <Listtask
                listtodo={listtodo}
                setListTodo={setListTodo}
                setEditIndex={setEditIndex}
                setIsEditing={setIsEditing}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;
