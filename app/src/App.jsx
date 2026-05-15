import { useState, useEffect, useSyncExternalStore } from 'react'
import { subscribe, getSnapshot, CUSTOM_STORAGE_EVENT } from './storage.jsx'
import './App.css'

const draggedState = {
  currentId: null,
  lastEnteredStatus: null,
};

function TaskCardExpanded() {
  return (
    <>
    </>
  )
}

function TaskCard({ id }) {

  function handleDragStart(event, id) {
    console.log(`Dragging started, ind is: ${id}`)
    draggedState.currentId = id;
  }

  function handleDragEnd(event) {
    // update external Storage for requried state - 
    // (you have state that object is over now) and subscribed 
    // column will do its job
    console.log("DRAG END EVENT FIRED")
    let newTasks = JSON.parse(localStorage.getItem(`${draggedState.lastEnteredStatus}_tasks`));
    console.log(newTasks);
    if (!newTasks.includes(id)) {
        newTasks.push(id);
        localStorage.setItem(
          `${draggedState.lastEnteredStatus}_tasks`, 
          JSON.stringify(newTasks)
        )
        window.dispatchEvent(new CustomEvent(CUSTOM_STORAGE_EVENT, {
          detail: { key: `column_${status}` }
        }))
    }
    console.log(localStorage.getItem(`${draggedState.lastEnteredStatus}_tasks`))
    draggedState.lastEnteredStatus = null;
    draggedState.currentId = null;
  }

  return (
    <>
      <div key={id} draggable="true" onDragEnd={handleDragEnd} onDragStart={(e) => handleDragStart(e, id)}  className="flex m-3 h-fit p-3 bg-lime-800 rounded">
        Placeholder
      </div>
    </>
  )
}

function Column({ bgColour = "bg-sky-300", status, children }) {
  const tasks_str = useSyncExternalStore(subscribe, getSnapshot(status));

  function handleDragEnter(event) {
    event.preventDefault();
    draggedState.lastEnteredStatus = status;
    console.log(`reached drag over the ${draggedState.lastEnteredStatus} column`)
  }

  function handleDragLeave(event) {
    console.log(`DRAGLEAVE EVENT FIRED UPON ${status}`);
    const ind = draggedState.currentId;
    console.log(`ind: ${ind}`);
    let tasks = JSON.parse(tasks_str);
    let del_ind = -1;
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i] === ind) {
        del_ind = i;
        break;
      }
    }
    if (del_ind !== -1) {
      tasks.splice(del_ind, 1);
      localStorage.setItem(`${status}_tasks`, JSON.stringify(tasks));
      window.dispatchEvent(new CustomEvent(CUSTOM_STORAGE_EVENT, {
        detail: { key: `column_${status}` }
      }))
    }
  }

  return (
    <>
    {/* onDragLeave={handleDragLeave}  */}
      <div onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} className={`flex-1 h-full ${bgColour} `}>
        {children}
        {JSON.parse(tasks_str).map((task_id) => (
          <TaskCard id={task_id} key={task_id}/>
        ))}
      </div>
    </>
  )
}

function Board() {
  const [tasks, updateTasks] = useState(
    JSON.parse(localStorage.getItem("tasks") || "[]")
  );

  return (
    <>
      <div className="flex w-full h-120">
        <Column status="created" bgColour="bg-teal-100"><TaskCard id="1"/></Column>
        <Column status="in-process" bgColour="bg-yellow-200" />
        <Column status="awaits-check" bgColour="bg-yellow-100" />
        <Column status="completed" bgColour="bg-lime-200" />
        <Column status="paid" bgColour="bg-blue-300" />
      </div>
    </>
  )
}

export default function App() {
  if (!localStorage.getItem("ind")) localStorage.setItem("ind", "1");
  
  function createNewTask() {
      let ind = localStorage.getItem("ind");

      localStorage.setItem(
        "ind", 
        parseInt(localStorage.getItem("ind"), 10) + 1
      );
  }

  return (
    <>
      <div className="main-organizer">
        <Board />
        <button className="mt-4" onClick={createNewTask}>Create New</button>
      </div>
    </>
  )
}
