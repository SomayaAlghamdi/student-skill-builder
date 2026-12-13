// Render reusable repository details and save controls.
import React, { useState } from 'react';
export default function ProjectCard({ project, onSave, saved }) {
    const [busy, setBusy] = useState(false);

    // Disable this action while its server request is running.
    async function handleSave() {
        setBusy(true);
        try {
            await onSave(project);
        } finally {
            setBusy(false);
        }
    }

    // Render repository information and its current save action.
    return <article className="project">
        <span className="tag">
            {project.language || 'Other'}
        </span>
        <h3>
            {project.name}
        </h3>
        <p className="project-description" title={project.description || ''}>
            {project.description || 'No description available.'}
        </p>
        <div className="meta">
            ★
            {project.stargazers_count}
            <span>
                {project.owner?.login || ''}
            </span>
        </div>
        <div className="actions">
            <a href={project.html_url} target="_blank" rel="noreferrer">View on GitHub ↗</a>
            <button disabled={busy} onClick={handleSave}>
                {busy ? 'Please wait…' : saved ? 'Remove' : 'Save'}
            </button>
        </div>
    </article>;
}
