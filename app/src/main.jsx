import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

const task_statuses = ["created", "in-process", "awaits-check", "completed", "paid"]
for (let status of task_statuses) {
  if (localStorage.getItem(`${status}_tasks`) === null) {
    localStorage.setItem(`${status}_tasks`, '[]')
  }
} // ensuring startup status-task_id binding


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
