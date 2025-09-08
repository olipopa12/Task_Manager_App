import React, { useEffect, useState } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { fetchTasks, createTask } from './services/taskService';


function App() {
  const [tasks, setTasks] = useState([]);

  //use taskService in order to fetch all tasks
  useEffect(() => {
    fetchTasks()
      .then(data => setTasks(data))
      .catch(err => console.error('Failed to fetch tasks', err));
  }, []);


  //use taskService in order to crete a new task
  const addTask = async (task) => {
    try {
      const newTask = await createTask(task);
      setTasks(prev => [...prev, newTask]);
    } catch (err) {
      console.error('Failed to create task', err);
    }
  };


  //the main screen
  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <div className="d-flex align-items-center mb-4">
            <h1 className="h3 mb-0">Task Manager</h1>
          </div>
          <div className="row g-4">
            <div className="col-12">
              <div className="position-lg-sticky" style={{ top: '1rem' }}>
                <div className="card shadow-sm">
                  <div className="card-header">Create Task</div>
                  <div className="card-body">
                    <TaskForm onAdd={addTask} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <span>Tasks List</span>
                  <span className="badge text-bg-secondary">{tasks.length}</span>
                </div>
                <div className="card-body">
                  <TaskList tasks={tasks} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default App;