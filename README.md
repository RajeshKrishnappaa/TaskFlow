# TaskFlow

A modern, responsive task management application built with React, TypeScript, and Context API with intermediate-level features.

## Features

### Core Features
- **Create Tasks**: Add new tasks with a simple, intuitive form
- **Toggle Completion**: Mark tasks as complete with a checkbox
- **Delete Tasks**: Remove tasks you no longer need
- **Edit Tasks**: Update task titles directly

### Intermediate Features
- **Task Persistence**: Tasks are saved to local storage and persist across sessions
- **Search & Filter**: Filter tasks by title to find what you need quickly
- **Task Statistics**: View total and completed task counts with completion percentage
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Beautiful UI**: Modern gradient design with smooth animations and transitions

## Technologies Used

- **React 18**: UI library
- **TypeScript**: Type-safe JavaScript
- **Context API**: State management
- **Vite**: Build tool and dev server
- **CSS3**: Modern styling with gradients and animations
- **Local Storage API**: Client-side data persistence

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── TaskForm.tsx     # Task input form
│   ├── TaskItem.tsx     # Individual task display
│   ├── TaskList.tsx     # Task list container
│   ├── TaskSearch.tsx   # Search/filter component
│   └── TaskStats.tsx    # Statistics display
├── context/             # State management
│   └── TaskContext.tsx  # Task context and hooks
├── types/               # TypeScript type definitions
│   └── Task.ts          # Task interface
├── App.tsx              # Main application component
├── App.css              # Application styling
└── main.tsx             # Entry point
```

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/RajeshKrishnappaa/TaskFlow.git
   cd TaskFlow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Visit `http://localhost:5174` in your web browser

## Usage

### Adding a Task
1. Type your task in the input field
2. Click "Add Task" or press Enter
3. Your task will appear in the list below

### Managing Tasks
- **Complete a Task**: Click the checkbox next to the task to toggle completion
- **Edit a Task**: Double-click on a task title to edit it, then press Enter or click outside
- **Delete a Task**: Click the red "Delete" button on the task
- **Search Tasks**: Use the search bar to filter tasks by title in real-time

### Viewing Statistics
- **Total Tasks**: Number of tasks created
- **Completed Tasks**: Number of tasks marked as complete
- **Completion Percentage**: Visual representation of progress

## Development

### Available Scripts

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Architecture & Implementation Details

### Context API State Management
Tasks are managed using React Context API with custom hooks for easy access throughout the application:

```typescript
const { 
  tasks, 
  addTask, 
  toggleTask, 
  deleteTask, 
  editTask,
  searchTasks,
  filteredTasks 
} = useTaskContext();
```

### Local Storage Integration
All tasks are automatically persisted to the browser's local storage:
- Saves on every task change
- Loads on app initialization
- Survives page refreshes and browser restarts

### Search & Filter Implementation
Real-time filtering without modifying original data:
- Uses `Array.filter()` for efficient searching
- Case-insensitive search
- Searches by task title

### Task Statistics
Calculated and displayed with:
- Total task count
- Completed task count
- Percentage calculation

### Responsive Design
CSS media queries for optimal viewing experience:
- **Desktop (1024px+)**: Full-featured layout with generous spacing
- **Tablet (768px - 1023px)**: Optimized spacing and sizing
- **Mobile (< 480px)**: Touch-friendly interface with full-width elements

## Color Scheme

- **Primary Gradient**: #667eea → #764ba2 (Purple)
- **Background**: Linear gradient purple
- **Cards**: White (rgba(255, 255, 255, 0.98))
- **Accent**: Red (#ff6b6b) for delete actions
- **Text**: Dark gray (#333) for readability
- **Borders**: Light gray (#e0e0e0)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Optimized re-renders with React Context
- Efficient list rendering with unique keys
- CSS animations for smooth transitions
- Minimal bundle size with Vite
- Local storage for instant load times
- Debounced search operations

## Future Enhancements

### High Priority
- Due dates for tasks with deadline warnings
- Priority levels (High, Medium, Low)
- Task categories or tags
- Dark mode toggle

### Medium Priority
- Drag and drop to reorder tasks
- Recurring tasks
- Task reminders
- Data export (JSON, CSV)

### Low Priority
- Backend API integration
- User authentication
- Collaborative task sharing
- Task history/undo functionality
- Recurring task templates

## Code Quality

- **Type Safety**: Full TypeScript coverage
- **Error Handling**: Proper error boundaries
- **Accessibility**: Semantic HTML and keyboard navigation
- **Performance**: Optimized re-renders and efficient algorithms

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

Steps to contribute:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Author

**Rajesh Krishnappaa**
- GitHub: [@RajeshKrishnappaa](https://github.com/RajeshKrishnappaa)
- Repository: [TaskFlow](https://github.com/RajeshKrishnappaa/TaskFlow)

## Support

If you encounter any issues or have questions, please:
- Open an issue on the GitHub repository
- Check existing issues for similar problems
- Provide detailed information about your issue

---

Built with ❤️ using React, TypeScript, and modern web technologies

Last Updated: January 13, 2026
