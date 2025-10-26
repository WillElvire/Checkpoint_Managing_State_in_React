import React, { useState } from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

/**
 * TaskList component displays the list of tasks
 * Handles filtering and provides task management functionality
 */
const TaskList = ({ tasks, onToggleTask, onDeleteTask, onStartEditing }) => {
  // Filter tasks based on completion status
  const [filter, setFilter] = useState('all');
  
  /**
   * Filter tasks based on the current filter setting
   */
  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'active':
        return !task.completed;
      case 'completed':
        return task.completed;
      default:
        return true;
    }
  });

  /**
   * Get task statistics
   */
  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const active = total - completed;
    
    return { total, completed, active };
  };

  const stats = getTaskStats();

  return (
    <div className="task-list-container">
      {/* Task Statistics and Filters */}
      <div className="task-list-header">
        <div className="task-stats">
          <div className="stat-item">
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.active}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
        
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Task List */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3>
              {filter === 'all' 
                ? 'No tasks yet' 
                : filter === 'active' 
                ? 'No active tasks' 
                : 'No completed tasks'
              }
            </h3>
            <p>
              {filter === 'all' 
                ? 'Add your first task to get started!' 
                : filter === 'active' 
                ? 'All tasks are completed! 🎉' 
                : 'Complete some tasks to see them here'
              }
            </p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggleTask}
              onDelete={onDeleteTask}
              onEdit={onStartEditing}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
