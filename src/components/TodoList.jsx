function TodoList() {
    const tasks = [
      { id: 1, task: "Learn React" },
      { id: 2, task: "Build App" },
      { id: 3, task: "Practice JSX" },
      { id: 4, task: "Understand Props" }
    ]
  
    return (
      <div>
        <h2>Todo List</h2>
        <ul>
          {tasks.map((item) => (
            <li key={item.id}>
              {item.task} <button>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  export default TodoList
  