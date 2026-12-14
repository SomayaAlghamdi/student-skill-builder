// Display account details and submit name changes.
import React, { useState } from 'react';
import { api } from '../utils/authApi.js';
export default function Profile({ user, onLogin, saved }) {
    const [message, setMessage] = useState('');
    // Save the name on the server and refresh the shared user object.
    async function submit(e) {
        e.preventDefault();
        try {
            const data = await api('profile', Object.fromEntries(new FormData(e.target)));
            onLogin(data.user);
            setMessage('Profile updated.');
        }
        catch (err) {
            setMessage(err.message);
        }
    }
    // Render the page or component using the current data.
    return <form className="panel auth" onSubmit={submit}>
        <div className="profile-heading">
            <span className="avatar">
                {user.full_name.trim().split(/\s+/).slice(0, 2).map(word => word[0].toUpperCase()).join('')}
            </span>
            <div>
                <h1>
                    {user.full_name}
                </h1>
                <p>
                    {user.email}
                </p>
            </div>
        </div>
        <p className="notice">
            {saved.length} {saved.length === 1 ? 'saved project' : 'saved projects'}
        </p>
        <h2>Personal Information</h2>
        <label>
            Full name
            <input name="full_name" defaultValue={user.full_name} required maxLength="100" />
        </label>
        <label>
            Email
            <input value={user.email} readOnly />
        </label>
        <button>Save Changes</button>
        <p role="status">
            {message}
        </p>
    </form>;
}
