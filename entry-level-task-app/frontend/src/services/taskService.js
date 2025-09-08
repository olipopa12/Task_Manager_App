const BASE_URL = process.env.REACT_APP_API_URL || '';
const TASKS_ENDPOINT = `${BASE_URL}/tasks`;

//fetch all tasks
export async function fetchTasks() {
    const response = await fetch(TASKS_ENDPOINT);
    if (!response.ok) {
        throw new Error(`Failed to fetch tasks: ${response.status}`);
    }
    return response.json();
}

//create a new task
export async function createTask(task) {
    const response = await fetch(TASKS_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
    });
    if (!response.ok) {
        throw new Error(`Failed to create task: ${response.status}`);
    }
    return response.json();
}
