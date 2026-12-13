// Reuse project cards to display the saved collection.
import React from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
export default function SavedProjects({ saved, onSave }) {
    // Render the page or component using the current data.
    return <>
        <h1>Saved Projects</h1>
        {!saved.length && <p>Your collection is empty. Explore projects and save the ones you want to practice later.</p>}
        <div className="grid">
            {saved.map(p => (
                <ProjectCard key={p.id} project={p} onSave={onSave} saved />
            ))}
        </div>
    </>;
}
