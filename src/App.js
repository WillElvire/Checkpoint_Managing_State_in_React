import React, { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

/**
 * Main App component that manages the overall state of the To-Do application
 * Handles task management, localStorage persistence, and coordinates between components
 */
function App() {
  // State to manage the list of tasks
  const [tasks, setTasks] = useState([]);
  
  // State to track which task is being edited
  const [editingTask, setEditingTask] = useState(null);

  /**
   * Load tasks from localStorage when the component mounts
   */
  useEffect(() => {
    const savedTasks = localStorage.getItem('todoTasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
      }
    }
  }, []);

  /**
   * Save tasks to localStorage whenever the tasks array changes
   */
  useEffect(() => {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }, [tasks]);

  /**
   * Add a new task to the list
   * @param {Object} taskData - Object containing task name and description
   */
  const addTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      name: taskData.name,
      description: taskData.description,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
  };

  /**
   * Update an existing task
   * @param {string} id - Task ID
   * @param {Object} updatedData - Updated task data
   */
  const updateTask = (id, updatedData) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, ...updatedData } : task
    ));
    setEditingTask(null);
  };

  /**
   * Toggle the completion status of a task
   * @param {string} id - Task ID
   */
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  /**
   * Delete a task from the list
   * @param {string} id - Task ID
   */
  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  /**
   * Start editing a task
   * @param {Object} task - Task object to edit
   */
  const startEditing = (task) => {
    setEditingTask(task);
  };

  /**
   * Cancel editing mode
   */
  const cancelEditing = () => {
    setEditingTask(null);
  };

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>📝 My To-Do List</h1>
          <p>Stay organized and get things done!</p>
        </header>
        
        <TaskForm 
          onAddTask={addTask}
          editingTask={editingTask}
          onUpdateTask={updateTask}
          onCancelEditing={cancelEditing}
        />
        
        <TaskList 
          tasks={tasks}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onStartEditing={startEditing}
        />
      </div>
    </div>
  );
}

export default App;
