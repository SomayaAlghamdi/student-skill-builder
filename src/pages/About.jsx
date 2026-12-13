import React from 'react';
import { Link } from 'react-router-dom';
// Introduce the platform and the four student developers.
export default function About() {
    const team = ['Somaya Alghamdi', 'Jana Bawaked', 'Raghad Ghamri', 'Wjood Alammari'];
    // Render the page or component using the current data.
    return (<>
        <section className="hero about-hero">
            <span className="eyebrow">ABOUT OUR PLATFORM</span>
            <h1>From classroom knowledge to real-world skills.</h1>
            <p>Helping university students discover practical programming projects and build confidence beyond the classroom.</p>
        </section>
        <div className="grid about-section">
            <section className="panel">
                <h2>Our Mission</h2>
                <p>Bridge the gap between academic learning and practical programming experience.</p>
            </section>
            <section className="panel">
                <h2>Why Student Skill Builder?</h2>
                <p>Finding a suitable project can be challenging. We simplify discovery by organizing public repositories around students' interests and programming languages.</p>
            </section>
        </div>
        <section className="about-section">
            <h2>How It Works</h2>
            <div className="grid">
                <article className="panel">
                    <span className="step">01</span>
                    <h3>Discover</h3>
                    <p>Search for real programming projects.</p>
                </article>
                <article className="panel">
                    <span className="step">02</span>
                    <h3>Explore</h3>
                    <p>Filter by language and review repository details.</p>
                </article>
                <article className="panel">
                    <span className="step">03</span>
                    <h3>Save &amp; Learn</h3>
                    <p>Build your own collection and practice at your pace.</p>
                </article>
            </div>
        </section>
        <section className="panel about-section">
            <h2>Powered by GitHub</h2>
            <p>We use the GitHub REST API to retrieve public repositories and their descriptions, languages and stars. Repository difficulty and quality are not independently verified.</p>
            <Link className="button" to="/explore">Explore Projects</Link>
        </section>
        <section className="about-section">
            <h2>Meet Our Team</h2>
            <p>Information Technology Students · King Abdulaziz University · CPIT405</p>
            <div className="team-grid">
                {team.map(name => (
                    <article className="panel team-member" key={name}>
                        <span className="avatar">
                            {name.split(' ').map(word => word[0]).join('')}
                        </span>
                        <h3>
                            {name}
                        </h3>
                        <p>Team Member</p>
                    </article>
                ))}
            </div>
        </section>
    </>);
}
