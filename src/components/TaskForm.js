import React, { useState, useEffect } from 'react';
import './TaskForm.css';

/**
 * TaskForm component handles adding new tasks and editing existing ones
 * Includes form validation and manages form state
 */
const TaskForm = ({ onAddTask, editingTask, onUpdateTask, onCancelEditing }) => {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });
  
  // Validation errors
  const [errors, setErrors] = useState({});
  
  // Check if we're in editing mode
  const isEditing = editingTask !== null;

  /**
   * Update form data when editing task changes
   */
  useEffect(() => {
    if (editingTask) {
      setFormData({
        name: editingTask.name,
        description: editingTask.description
      });
    } else {
      setFormData({ name: '', description: '' });
    }
    setErrors({});
  }, [editingTask]);

  /**
   * Handle input changes
   * @param {Event} e - Input change event
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Validate form data
   * @returns {boolean} - True if valid, false otherwise
   */
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Task name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Task name must be at least 3 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Task description is required';
    } else if (formData.description.trim().length < 5) {
      newErrors.description = 'Task description must be at least 5 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle form submission
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    const taskData = {
      name: formData.name.trim(),
      description: formData.description.trim()
    };
    
    if (isEditing) {
      onUpdateTask(editingTask.id, taskData);
    } else {
      onAddTask(taskData);
    }
    
    // Reset form
    setFormData({ name: '', description: '' });
    setErrors({});
  };

  /**
   * Handle cancel button click
   */
  const handleCancel = () => {
    setFormData({ name: '', description: '' });
    setErrors({});
    onCancelEditing();
  };

  return (
    <div className="task-form-container">
      <form className="task-form" onSubmit={handleSubmit}>
        <h2>{isEditing ? 'Edit Task' : 'Add New Task'}</h2>
        
        <div className="form-group">
          <label htmlFor="name">Task Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Enter task name..."
            maxLength={100}
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className={errors.description ? 'error' : ''}
            placeholder="Enter task description..."
            rows="3"
            maxLength={500}
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {isEditing ? 'Update Task' : 'Add Task'}
          </button>
          {isEditing && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
