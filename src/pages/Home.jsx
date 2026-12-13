// Show the signed-in student a personalized welcome.
import React from 'react';
import { Link } from 'react-router-dom';
export default function Home({ user }) {
    // Render the page or component using the current data.
    return <>
        <section className="hero">
            {user && <p className="welcome">
                Welcome, {user.full_name}!
            </p>}
            <span className="eyebrow">LEARN BY BUILDING</span>
            <h1>
                Build skills.
                <br />
                Build your future.
            </h1>
            <p>Discover real coding projects and turn your university knowledge into practical experience.</p>
            <Link className="button" to="/explore">Explore Projects →</Link>
            {user && <Link className="secondary button" to="/saved">My Saved Projects</Link>}
        </section>
        <h2>Explore by language</h2>
        <div className="grid">
            {['Python', 'Java', 'JavaScript', 'C++', 'PHP', 'HTML'].map(language => (
                <Link className="project language" key={language} to={'/explore?language=' + encodeURIComponent(language)}>
                    <h3>
                        {language}
                    </h3>
                    <p>Discover practical projects →</p>
                </Link>
            ))}
        </div>
    </>;
}
