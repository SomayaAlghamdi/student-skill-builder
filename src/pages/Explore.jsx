// Collect optional search filters and display GitHub results.
import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchProjects } from '../utils/githubApi.js';
import ProjectCard from '../components/ProjectCard.jsx';
export default function Explore({ onSave, saved }) {
    const [params] = useSearchParams();
    const [keyword, setKeyword] = useState('');
    const [language, setLanguage] = useState(params.get('language') || '');
    const [sort, setSort] = useState('');
    const [beginner, setBeginner] = useState(false);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [searched, setSearched] = useState(false);
    // Submit the selected filters and handle loading and API errors.
    async function search(e) {
        e?.preventDefault();
        setLoading(true);
        setError('');
        setSearched(true);
        try {
            setProjects(await searchProjects(keyword, language, sort, beginner));
        }
        catch (err) {
            setError(err.message);
            setProjects([]);
        }
        finally {
            setLoading(false);
        }
    }
    // Render the page or component using the current data.
    return <>
        <h1>Explore Projects</h1>
        <p>Find public repositories to practice your programming skills.</p>
        <form className="search" onSubmit={search}>
            <label>
                Keyword
                <input
                    value={keyword}
                    onChange={e => setKeyword(e.target.value)}
                    placeholder="e.g. calculator"
                />
            </label>
            <label>
                Language
                <select value={language} onChange={e => setLanguage(e.target.value)}>
                    <option value="">All languages</option>
                    {['Python', 'Java', 'JavaScript', 'C++', 'PHP', 'HTML'].map(l => (
                        <option key={l}>
                            {l}
                        </option>
                    ))}
                </select>
            </label>
            <label>
                Sort
                <select value={sort} onChange={e => setSort(e.target.value)}>
                    <option value="">Best Match</option>
                    <option value="stars">Most Stars</option>
                    <option value="updated">Recently Updated</option>
                </select>
            </label>
            <label className="check">
                <input
                    type="checkbox"
                    checked={beginner}
                    onChange={e => setBeginner(e.target.checked)}
                />
                Beginner-friendly
            </label>
            <button disabled={loading}>Search</button>
        </form>
        <p className="hint">Beginner-friendly searches use GitHub topic labels; difficulty is not independently verified.</p>
        {loading ? <p role="status">Loading projects…</p> : error ? <p role="alert" className="error">
            {error}
        </p> : <>
            <p>
                {searched ? projects.length + ' projects displayed' : 'Search by keyword, language, or both. Leave both empty to discover general programming projects.'}
            </p>
            {/* Explain an empty search result without treating it as an error. */}
            {searched && projects.length === 0 && (
                <p role="status">No projects found. Try different filters.</p>
            )}
            <div className="grid">
                {projects.map(p => (
                    <ProjectCard
                        key={p.id}
                        project={p}
                        onSave={onSave}
                        saved={saved.some(s => s.id === p.id)}
                    />
                ))}
            </div>
        </>}
    </>;
}
