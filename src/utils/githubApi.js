// Retrieve public repositories from GitHub using fetch.
export async function searchProjects(keyword, language, sort, beginner) {
    // Build the search query from optional filters.
    const terms = [];
    if (keyword.trim()) {
        terms.push(keyword.trim());
    } else if (!language && !beginner) {
        terms.push('programming');
    }
    if (language) {
        terms.push('language:' + language);
    }
    if (beginner) {
        terms.push('topic:beginner-friendly');
    }
    terms.push('archived:false');
    const q = terms.join(' ');
    // Encode the query and request at most 24 repositories.
    const params = new URLSearchParams({ q, per_page: '24' });
    if (sort) {
        params.set('sort', sort);
        params.set('order', 'desc');
    }
    const response = await fetch('https://api.github.com/search/repositories?' + params);
    if (!response.ok)
        throw new Error(response.status === 403 || response.status === 429 ? 'GitHub request limit reached. Please try again later.' : 'Unable to load projects.');
    const data = await response.json();
    return data.items;
}
