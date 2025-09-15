import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Addtask({
  listtodo,
  setListTodo,
  editIndex,
  setEditIndex,
  isEditing,
  setIsEditing,
}) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  useEffect(() => {
    if (isEditing && editIndex !== null) {
      const task = listtodo[editIndex];
      setTitle(task.title);
      setDesc(task.desc);
    }
  }, [isEditing, editIndex, listtodo]);
  const save = () => {
    if (title === "" || desc === "") return;
    const newTask = { title, desc };
    if (isEditing) {
      const updatedList = [...listtodo];
      updatedList[editIndex] = newTask;
      setListTodo(updatedList);
      setIsEditing(false);
      setEditIndex(null);
    } else {
      setListTodo([...listtodo, newTask]);
    }
    setTitle("");
    setDesc("");
    navigate("/Listtask");
  };
  return (
    <div className="app-container">
      {" "}
      <div>Title</div>{" "}
      <div className="input-container">
        {" "}
        <input
          type="text"
          placeholder="add a new task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />{" "}
      </div>{" "}
      <div>Desc</div>{" "}
      <div className="next-container">
        {" "}
        <input
          type="text"
          placeholder="add a name"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />{" "}
      </div>{" "}
      <button onClick={save}>{isEditing ? "Update" : "Submit"}</button>{" "}
    </div>
  );
}
export default Addtask;
