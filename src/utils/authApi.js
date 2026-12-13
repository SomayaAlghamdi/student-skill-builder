// Send JSON requests to PHP through the Vite proxy.
export async function api(file, body) {
    // GET reads data; POST submits JSON to the selected endpoint.
    const options = body === undefined ? {} : {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    };
    const response = await fetch('/api/' + file + '.php', options);

    // Decode the response and pass server errors to the calling page.
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || 'Request failed.');
    }
    return data;
}
