// Validate matching passwords before creating an account.
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../utils/authApi.js';
export default function Register() {
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const navigate = useNavigate();
    // Check matching passwords before sending the registration request.
    async function submit(e) {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target));
        if (data.password !== data.confirm) {
            setError('Passwords do not match.');
            return;
        }
        setBusy(true);
        setError('');
        try {
            await api('register', data);
            navigate('/login');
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
        <h1>Create Your Account</h1>
        <label>
            Full name
            <input name="full_name" required maxLength="100" />
        </label>
        <label>
            Email
            <input name="email" type="email" required />
        </label>
        <label>
            Password
            <input name="password" type="password" minLength="8" required />
        </label>
        <label>
            Confirm password
            <input name="confirm" type="password" required />
        </label>
        {error && <p role="alert" className="error">
            {error}
        </p>}
        <button disabled={busy}>Register</button>
        <p>
            Already registered?{' '}
            <Link to="/login">Log In</Link>
        </p>
    </form>;
}
