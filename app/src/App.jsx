import { useState, useEffect, useSyncExternalStore } from 'react'
import { subscribe, getSnapshot } from './storage.jsx'
import './App.css'

const draggedState = {lastEnteredStatus: null};

function TaskCardExpanded() {
  return (
    <>
    </>
  )
}

function TaskCard({ id }) {

  function handleDragStart(event, id) {
    event.dataTransfer.setData("text/plain", id);
    console.log("dragging started...");
  }

  function handleDragEnd(event) {
    // update external Storage for requried state - 
    // (you have state that object is over now) and subscribed 
    // column will do its job
    let newTasks = JSON.parse(localStorage.getItem(draggedState.lastEnteredStatus) || "[]");
    if (!newTasks.includes(id)) {
        newTasks.push(id);
        localStorage.setItem(
          draggedState.lastEnteredStatus, 
          JSON.stringify(newTasks)
        )
    }
    draggedState.lastEnteredStatus = null;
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
  // const [tasks, updateTasks] = useState(() => {
  //   const res = localStorage.getItem(status);
  //   if (!res) localStorage.setItem(status, JSON.stringify([]));
  //   return res ? JSON.parse(res) : [];
  // })

  // useEffect(() => {
  //   localStorage.setItem(status, JSON.stringify(tasks));
  // }, [tasks]);

  const tasks = useSyncExternalStore(subscribe, getSnapshot(status));

  function handleDragEnter(event) {
    event.preventDefault();
    draggedState.lastEnteredStatus = status;
    console.log(`reached drag over the ${status} column`)
  }

  function handleDragLeave(event) {
    const ind = event.dataTransfer;
    let del_ind = -1;
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i] === ind) {
        del_ind = i;
        break;
      }
    }
    if (del_ind !== -1) {
      let newTasks = tasks.splice(del_ind, 1);
      updateTasks(newTasks);
    }
  }

  return (
    <>
      <div onDragEnter={handleDragEnter}  className={`flex-1 h-full ${bgColour} `}>
        {children}
        {tasks.map((task) => {
          <TaskCard id={task.id}/>
        })}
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
