export function TodoItem({ id, title, completed, toggleTodo, deleteTodo }) {

  return (
    <li key={id} className="list-item">
      <label>
        <input type="checkbox" checked={completed} onChange={() => toggleTodo(id)} />
        {title}
      </label>
      <button className="btn btn-danger" onClick={() => deleteTodo(id)}>Delete</button>
    </li>
  )
}