// Submit credentials and update the signed-in user.
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/authApi.js';
export default function Login({ onLogin }) {
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();
    // Send the form values to PHP and update shared account state.
    async function submit(e) {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            const data = await api('login', Object.fromEntries(new FormData(e.target)));
            onLogin(data.user);
            navigate('/explore');
        }
        catch (err) {
            setError(err.message);
        }
        finally {
            setBusy(false);
        }
    }
    // Render the page or component using the current data.
    return <form className="panel auth" onSubmit={submit}>
        <h1>Welcome Back</h1>
        <label>
            Email
            <input name="email" type="email" required />
        </label>
        <label>
            Password
            <input name="password" type="password" required />
        </label>
        {error && <p role="alert" className="error">
            {error}
        </p>}
        <button disabled={busy}>
            {busy ? 'Signing in…' : 'Log In'}
        </button>
        <p>
            New here?{' '}
            <Link to="/register">Create an account</Link>
        </p>
    </form>;
}
