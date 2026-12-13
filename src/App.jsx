// Manage shared account and saved-project state and application routes.
import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Explore from './pages/Explore.jsx';
import About from './pages/About.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Profile from './pages/Profile.jsx';
import SavedProjects from './pages/SavedProjects.jsx';
import { api } from './utils/authApi.js';
export default function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saved, setSaved] = useState([]);
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    // Restore the PHP session when the application first loads.
    useEffect(() => {
        api('session')
            .then(data => setUser(data.user))
            .catch(() => setMessage('Account service unavailable. You can still explore projects.'))
            .finally(() => setLoading(false));
    }, []);
    // Reload the saved collection whenever the signed-in user changes.
    useEffect(() => {
        let active = true;
        setSaved([]);
        if (user)
            api('saved_projects').then(d => {
                if (active)
                    setSaved(d.projects);
            }).catch(e => {
                if (active)
                    setMessage(e.message);
            });
        return () => { active = false; };
    }, [user]);
    // Guests must sign in before saving a repository.
    async function toggle(project) {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            // Choose the operation using the current saved collection.
            const action = saved.some(p => p.id === project.id) ? 'remove' : 'save';
            const data = await api('saved_projects', { action, project });
            setSaved(data.projects);
            setMessage('');
        }
        catch (e) {
            setMessage(e.message);
        }
    }
    // End the server session before clearing the local user state.
    async function logout() {
        try {
            await api('logout', {});
            setUser(null);
            navigate('/');
        }
        catch (e) {
            setMessage(e.message);
        }
    }
    return <>
        {/* Let keyboard users bypass repeated navigation links. */}
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Navbar user={user} onLogout={logout} />
        <main id="main-content" tabIndex={-1}>
            {message && <p role="status" className="notice">
                {message}
            </p>}
            <Routes>
                <Route path="/" element={<Home user={user} />} />
                <Route path="/explore" element={<Explore onSave={toggle} saved={saved} />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login onLogin={setUser} />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/profile"
                    element={<ProtectedRoute user={user} loading={loading}>
                        <Profile user={user} onLogin={setUser} saved={saved} />
                    </ProtectedRoute>}
                />
                <Route
                    path="/saved"
                    element={<ProtectedRoute user={user} loading={loading}>
                        <SavedProjects saved={saved} onSave={toggle} />
                    </ProtectedRoute>}
                />
                <Route path="*" element={<h1>Page not found</h1>} />
            </Routes>
        </main>
        <Footer />
    </>;
}
