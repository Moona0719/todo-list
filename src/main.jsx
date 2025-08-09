import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const _data = [
  {
    content: "Research the Papers",
    completed: false,
    createAt: "07-08-2025",
  },
  {
    content: "Build infra system",
    completed: false,
    createAt: "07-08-2025",
  },
  {
    content: "planing for system",
    completed: false,
    createAt: "07-08-2025",
  },
  {
    content: "text infra system",
    completed: false,
    createAt: "07-08-2025",
  }
];

_data.forEach(element => {
  element.id = crypto.randomUUID();
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App _todos={_data}/>
  </StrictMode>,
)
