// Select the API path based on the running environment.
// Development uses the Vite proxy, while production uses PHP directly.
const API_BASE = import.meta.env.DEV ? '/api/' : '/backend/';

// Send JSON requests to the PHP backend.
export async function api(file, body) {

    // GET reads data; POST submits JSON to the selected endpoint.
    const options = body === undefined ? {} : {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    };

    // Send the request using the appropriate API path.
    const response = await fetch(
        API_BASE + file + '.php',
        options
    );

    // Decode the JSON response.
    const data = await response.json();

    // Pass server errors to the calling page.
    if (!response.ok) {
        throw new Error(data.error || 'Request failed.');
    }

    return data;
}