import { useNavigate } from "react-router-dom";
function Listtask({ listtodo = [], setListTodo, setEditIndex, setIsEditing }) {
  const navigate = useNavigate();
  const deleteTodo = (index) => {
    setListTodo(listtodo.filter((_, i) => i !== index));
  };
  const editTodo = (index) => {
    setEditIndex(index);
    setIsEditing(true);
    navigate("/Addtask");
  };
  return (
    <div className="app-container">
      <div className="listtask-box">
        <h3>Task List</h3>
        {listtodo.length === 0 ? (
          <p>No tasks added yet.</p>
        ) : (
          <ul className="todo-list">
            {listtodo.map((task, index) => (
              <li key={index}>
                <span>{task.desc}</span>
                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(index)}
                >
                  Delete
                </button>
                <button className="edit-btn" onClick={() => editTodo(index)}>
                  Edit
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
export default Listtask;
