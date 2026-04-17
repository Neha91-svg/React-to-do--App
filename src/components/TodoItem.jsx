import React from 'react';

const TodoItem = ({ todo, toggleComplete, deleteTodo }) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content" onClick={() => toggleComplete(todo.id)}>
        <span className="checkbox">
          {todo.completed && <span className="checkmark">✔</span>}
        </span>
        <span className="text">{todo.text}</span>
      </div>
      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        &times;
      </button>
    </li>
  );
};

export default TodoItem;
