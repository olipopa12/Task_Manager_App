import React, { useState } from 'react';



//the form used to add a new task
export default function TaskForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');


    const submit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd({ title: title.trim(), description: description.trim() });
        setTitle('');
        setDescription('');
    };


    return (
        <form onSubmit={submit}>
            <div className="row g-2 align-items-end">
                <div className="col-12 col-md-4">
                    <label htmlFor="title" className="form-label">Title</label>
                    <input
                        id="title"
                        className="form-control"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Title"
                        required
                    />
                </div>
                <div className="col-12 col-md-6">
                    <label htmlFor="description" className="form-label">Description</label>
                    <input
                        id="description"
                        className="form-control"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Description"
                    />
                </div>
                <div className="col-12 col-md-2 d-grid">
                    <button type="submit" className="btn btn-primary">Add Task</button>
                </div>
            </div>
        </form>
    );
}