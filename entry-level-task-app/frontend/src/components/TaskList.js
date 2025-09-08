import React from 'react';

//shows the list of tasks, if no tasks found in the database then "No tasks yet" message will show
export default function TaskList({ tasks }) {
    if (!tasks || tasks.length === 0) return (
        <div className="text-body-secondary">No tasks yet.</div>
    );


    return (
        <ul className="list-group list-group-flush">
            {tasks.map(t => (
                <li className="list-group-item" key={t.id}>
                    <h6 className="mb-1">{t.title}</h6>
                    {t.description && (
                        <div className="text-body-secondary">{t.description}</div>
                    )}
                </li>
            ))}
        </ul>
    );
}