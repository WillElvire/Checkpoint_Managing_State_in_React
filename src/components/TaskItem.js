import React from 'react';
import './TaskItem.css';

/**
 * TaskItem component represents a single task in the list
 * Displays task information and provides action buttons
 */
const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  /**
   * Format the creation date for display
   * @param {string} dateString - ISO date string
   * @returns {string} - Formatted date string
   */
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      return 'Today';
    } else if (diffDays === 2) {
      return 'Yesterday';
    } else if (diffDays <= 7) {
      return `${diffDays - 1} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  /**
   * Handle task completion toggle
   */
  const handleToggle = () => {
    onToggle(task.id);
  };

  /**
   * Handle task deletion
   */
  const handleDelete = () => {
    onDelete(task.id);
  };

  /**
   * Handle task editing
   */
  const handleEdit = () => {
    onEdit(task);
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="task-header">
          <div className="task-checkbox">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
              className="checkbox-input"
              id={`task-${task.id}`}
            />
            <label htmlFor={`task-${task.id}`} className="checkbox-label">
              <span className="checkmark"></span>
            </label>
          </div>
          
          <div className="task-info">
            <h3 className="task-name">{task.name}</h3>
            <p className="task-description">{task.description}</p>
            <div className="task-meta">
              <span className="task-date">
                Created {formatDate(task.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="task-actions">
        <button 
          className="action-btn edit-btn"
          onClick={handleEdit}
          title="Edit task"
        >
          ✏️
        </button>
        <button 
          className="action-btn delete-btn"
          onClick={handleDelete}
          title="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
