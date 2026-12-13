import React from 'react';
import { Link, NavLink } from 'react-router-dom';
// Display public links and account-specific navigation.
export default function Navbar({ user, onLogout }) {
    // Render the page or component using the current data.
    return (<header>
        <nav>
            <Link className="brand" to="/">&lt;/&gt; Student Skill Builder</Link>
            <div className="navlinks">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About Us</NavLink>
                <NavLink to="/explore">Explore Projects</NavLink>
                {/* Only signed-in users see account links. */}
                {user ? (<>
                            <NavLink to="/saved">Saved Projects</NavLink>
                            <NavLink to="/profile">My Profile</NavLink>
                            <button onClick={onLogout}>Log Out</button>
                        </>) : (<>
                            <NavLink to="/login">Log In</NavLink>
                            <Link className="button" to="/register">Sign Up</Link>
                        </>)}
            </div>
        </nav>
    </header>);
}
