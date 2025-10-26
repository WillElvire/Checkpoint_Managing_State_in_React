# To-Do List Application

A modern, responsive To-Do List application built with React that demonstrates various aspects of state management. The application allows users to add, edit, delete, and mark tasks as completed with persistent storage and form validation.

## Features

### Core Functionality
- ✅ **Add Tasks**: Create new tasks with name and description
- ✅ **Edit Tasks**: Click on any task to edit its details
- ✅ **Delete Tasks**: Remove tasks with confirmation prompt
- ✅ **Mark Complete**: Toggle task completion status
- ✅ **Persistent Storage**: Tasks are saved to localStorage and restored on page reload

### User Experience
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- 🔍 **Task Filtering**: Filter tasks by status (All, Active, Completed)
- 📊 **Task Statistics**: View total, active, and completed task counts
- ✨ **Visual Feedback**: Completed tasks are visually distinguished

### Form Validation
- **Required Fields**: Both task name and description are required
- **Minimum Length**: Task name (3+ chars), description (5+ chars)
- **Real-time Validation**: Errors clear as user types
- **Character Limits**: Prevents excessively long inputs

## Project Structure

```
src/
├── components/
│   ├── TaskForm.js      # Form for adding/editing tasks
│   ├── TaskForm.css     # Styling for the form
│   ├── TaskList.js      # Container for task list with filtering
│   ├── TaskList.css     # Styling for the task list
│   ├── TaskItem.js      # Individual task component
│   └── TaskItem.css     # Styling for individual tasks
├── App.js               # Main application component
├── App.css              # Main application styling
├── index.js             # Application entry point
└── index.css            # Global styles
```

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd react/state-mgnt
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   The application will automatically open at `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## Usage Guide

### Adding a New Task
1. Enter a task name (minimum 3 characters)
2. Enter a description (minimum 5 characters)
3. Click "Add Task" button
4. The task will appear in your list immediately

### Managing Tasks
- **Mark Complete**: Click the checkbox next to any task
- **Edit Task**: Click the edit (✏️) button on any task
- **Delete Task**: Click the delete (🗑️) button and confirm
- **Filter Tasks**: Use the filter buttons to view All, Active, or Completed tasks

### Data Persistence
- All tasks are automatically saved to your browser's localStorage
- Tasks persist between browser sessions
- No data is sent to external servers

## Technical Implementation

### State Management
The application uses React's built-in state management with hooks:
- `useState` for component state
- `useEffect` for side effects and localStorage operations
- Props drilling for component communication

### Key Components

#### App.js
- Main application component
- Manages global task state
- Handles localStorage persistence
- Coordinates between child components

#### TaskForm.js
- Handles task creation and editing
- Implements form validation
- Manages form state and error handling

#### TaskList.js
- Displays filtered task list
- Provides task statistics
- Implements filtering functionality

#### TaskItem.js
- Renders individual tasks
- Handles task actions (toggle, edit, delete)
- Provides visual feedback for task status

### Styling Approach
- CSS modules for component-specific styling
- Responsive design with mobile-first approach
- Modern CSS features (flexbox, grid, transitions)
- Consistent color scheme and typography

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

Potential features for future development:
- Task priorities and due dates
- Task categories and tags
- Drag and drop reordering
- Export/import functionality
- Dark mode theme
- Task search functionality
- Collaborative features

## Contributing

This is a demonstration project showcasing React state management concepts. Feel free to use this code as a learning resource or starting point for your own projects.

## License

This project is open source and available under the MIT License.
