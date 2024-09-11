// HttpClient to make HTTP requests
export class HttpClient {
  // Method to handle HTTP GET requests
  static async get(url) {
      try {
          const response = await fetch(url);
          if (!response.ok) {
              throw new Error(`Error: ${response.status}`);
          }
          return await response.json(); // Parse the JSON data
      } catch (error) {
          console.error('GET request failed:', error);
          return null;
      }
  }

  // Method to handle HTTP POST requests
  static async post(url, data) {
      try {
          const response = await fetch(url, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json'
              },
              body: JSON.stringify(data) // Send the data as JSON
          });
          if (!response.ok) {
              throw new Error(`Error: ${response.status}`);
          }
          return await response.json();
      } catch (error) {
          console.error('POST request failed:', error);
          return null;
      }
  }
  
  // You can add PUT, DELETE methods here
}
