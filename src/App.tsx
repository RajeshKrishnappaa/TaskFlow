import './App.css'
import { TaskProvider } from './context/TaskContext'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { TaskSearch } from './components/TaskSearch'
import { TaskStats } from './components/TaskStats'

function App() {
  return (
    <TaskProvider>
      <div className="app">
        <h1>Task Flow</h1>
        <TaskStats />
        <TaskSearch />
        <TaskForm />
        <TaskList />
      </div>
    </TaskProvider>
  )
}

export default App
