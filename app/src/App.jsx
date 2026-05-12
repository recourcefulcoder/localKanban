import { useState } from 'react'
import './App.css'

function KanbanCardExpanded() {
  return (
    <>
    </>
  )
}

function KanbanCard({ key }) {
  function handleDragStart(event, id) {
    event.dataTransfer.setData("text/plain", id);
    console.log("dragging started...");
  }

  return (
    <>
      <div draggable="true" onDragStart={(e) => handleDragStart(e, key)}  className="flex m-3 h-fit p-3 bg-lime-800 rounded">
        Placeholder
      </div>
    </>
  )
}

function Column({ bgColour = "bg-sky-300", status, children }) {

  function handleDragOver(event) {
    event.preventDefault();
    console.log(`currently dragging over the ${status} column`)
  }
  return (
    <>
      <div onDragOver={handleDragOver} className={`flex-1 h-full ${bgColour} `}>
        {children}

      </div>
    </>
  )
}

function Board() {
  const [tasks, updateTasks] = useState(localStorage.getItem("tasks"));
  const [columns, updateColumns] = useState(localStorage.getItem("columns"));
  return (
    <>
      <div className="flex w-full h-120">
        <Column status="created" bgColour="bg-teal-100"><KanbanCard key='1'/></Column>
        <Column status="in-process" bgColour="bg-yellow-200"><KanbanCard key='2'/></Column>
        <Column status="awaits-check" bgColour="bg-yellow-100"><KanbanCard key='3'/></Column>
        <Column status="completed" bgColour="bg-lime-200"><KanbanCard key='4'/></Column>
        <Column status="paid" bgColour="bg-blue-300"><KanbanCard key='5'/></Column>
      </div>
    </>
  )
}

export default function App() {
  if (!localStorage.getItem("ind")) localStorage.setItem("ind", "1");
  return (
    <>
      <div className="main-organizer">
        <Board />
        <button className="mt-4" >Create New</button>
      </div>
    </>
  )
}
