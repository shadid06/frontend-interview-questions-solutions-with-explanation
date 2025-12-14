import React, { useState, useEffect, Suspense } from "react";

interface Todo {
  userId: number;
  id: number;
  todo: string;
  completed: boolean;
}

const TodoComponent = () => {
  //get todos from api

  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const getTodos = async () => {
      try {
        const response = await fetch("https://dummyjson.com/todos");
        const data = await response.json();
        setTodos(data.todos);
      } catch (error) {
        console.error("Failed to fetch todos:", error);
      }
    };

    getTodos();
  }, []);
  const [newTodo, setNewTodo] = useState<string>("");
  const [editingTodoId, setEditingTodoId] = useState<number | null>(null);
  const [editingTodoText, setEditingTodoText] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTodo(e.target.value);
  };

  const handleAddTodo = () => {
    if (newTodo.trim() === "") return;

    const newTodoItem: Todo = {
      userId: 1,
      id: todos.length + 1,
      todo: newTodo,
      completed: false,
    };

    setTodos([...todos, newTodoItem]);
    setNewTodo("");
  };

  const handleMarkAsCompletedAndNotCompleted = (id: number) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(updatedTodos);
  };

  const handleEditTodo = (id: number) => {
    const todoToEdit = todos.find((todo) => todo.id === id);
    if (todoToEdit) {
      setEditingTodoId(id);
      setEditingTodoText(todoToEdit.todo);
    }
  };

  const handleSaveTodo = (id: number) => {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, todo: editingTodoText };
      }
      return todo;
    });
    setTodos(updatedTodos);
    setEditingTodoId(null);
    setEditingTodoText("");
  };

  return (
    <div>
      <h1>Todo Component</h1>
      <Suspense fallback={<div>Loading...</div>}>
        <div>
          <input
            type="text"
            placeholder="Add Todo"
            value={newTodo}
            onChange={handleInputChange}
          />
          <button onClick={handleAddTodo}>Add</button>
        </div>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {editingTodoId === todo.id ? (
                <>
                  <input
                    type="text"
                    value={editingTodoText}
                    onChange={(e) => setEditingTodoText(e.target.value)}
                  />
                  <button onClick={() => handleSaveTodo(todo.id)}>Save</button>
                  <button onClick={() => setEditingTodoId(null)}>Cancel</button>
                </>
              ) : (
                <>
                  {todo.todo}{" "}
                  <span
                    style={{
                      textDecoration: todo.completed ? "line-through" : "none",
                    }}
                  >
                    {todo.completed ? " -:Completed" : " -:Not Completed"}
                  </span>
                  <button onClick={() => handleEditTodo(todo.id)}>
                    Edit Todo
                  </button>
                  <button
                    onClick={() =>
                      handleMarkAsCompletedAndNotCompleted(todo.id)
                    }
                  >
                    {todo.completed
                      ? "Mark as Not Completed"
                      : "Mark as Completed"}
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </Suspense>
    </div>
  );
};

export default TodoComponent;
