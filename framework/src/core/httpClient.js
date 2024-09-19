// HttpClient to make HTTP requests
export class HttpClient {
    // Centralized request logic for all HTTP methods
    static async request(url, { method = 'GET', headers = {}, body = null } = {}) {
        try {
            console.info(`Making ${method} request to: ${url}`);

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    ...headers
                },
                body: body ? JSON.stringify(body) : null // Only include body for methods like POST, PUT
            });

            if (!response.ok) {
                throw new Error(`HTTP ${method} Error: ${response.status} - ${response.statusText}`);
            }

            // Assume the response is JSON. Can be extended to handle other formats.
            return await response.json();
        } catch (error) {
            console.error(`${method} request failed:`, error);
            return { error: `${method} request failed: ${error.message}` };
        }
    }

    // GET request (no body)
    static async get(url, headers = {}) {
        return this.request(url, { method: 'GET', headers });
    }

    // POST request (with body)
    static async post(url, data = {}, headers = {}) {
        return this.request(url, { method: 'POST', headers, body: data });
    }

    // PUT request (with body)
    static async put(url, data = {}, headers = {}) {
        return this.request(url, { method: 'PUT', headers, body: data });
    }

    // PATCH request (with body)
    static async patch(url, data = {}, headers = {}) {
        return this.request(url, { method: 'PATCH', headers, body: data });
    }

    // DELETE request (optionally with body)
    static async delete(url, data = {}, headers = {}) {
        return this.request(url, { method: 'DELETE', headers, body: data });
    }
}
