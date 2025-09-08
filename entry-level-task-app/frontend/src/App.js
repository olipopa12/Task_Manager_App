import React, { useEffect, useState } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';


function App() {
  const [tasks, setTasks] = useState([]);
  const API = 'http://localhost:8080/tasks'; //the API URL


  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error('Failed to fetch tasks', err));
  }, []);


  const addTask = async (task) => {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });
    const newTask = await res.json();
    setTasks(prev => [...prev, newTask]);
  };


  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="d-flex align-items-center mb-4">
            <h1 className="h3 mb-0">Task Manager</h1>
          </div>
          <div className="card mb-4 shadow-sm">
            <div className="card-body">
              <TaskForm onAdd={addTask} />
            </div>
          </div>
          <TaskList tasks={tasks} />
        </div>
      </div>
    </div>
  );
}


export default App;