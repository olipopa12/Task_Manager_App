import React from 'react';

//shows the list of tasks
export default function TaskList({ tasks }) {
    if (!tasks || tasks.length === 0) return (
        <div className="alert alert-secondary" role="alert">No tasks yet.</div>
    );


    return (
        <div className="row g-3">
            {tasks.map(t => (
                <div className="col-12" key={t.id}>
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title mb-1">{t.title}</h5>
                            {t.description && (
                                <p className="card-text text-body-secondary mb-0">{t.description}</p>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}