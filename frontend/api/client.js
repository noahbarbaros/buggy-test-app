// API client with no error handling

class APIClient {
  constructor() {
    this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
  }

  // CRITICAL BUG: No error handling at all!
  async get(endpoint) {
    // BUG: If fetch fails, entire app crashes
    const response = await fetch(`${this.baseURL}${endpoint}`);
    
    // BUG: No check if response is ok (200-299)
    // If server returns 500, response.json() might fail
    const data = await response.json();
    
    // BUG: Assuming data is always valid
    return data;
  }

  async post(endpoint, body) {
    // BUG: No try-catch!
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // BUG: Token might be null, causing auth failures
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify(body)
    });

    // BUG: No status code checking
    // 500 errors return HTML, JSON.parse will fail
    return await response.json();
  }

  async delete(endpoint) {
    // BUG: No confirmation, accidental deletes are permanent
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE'
    });
    
    // BUG: Not handling 204 No Content responses
    return await response.json(); // This will fail on 204!
  }

  // BUG: No request timeout
  // BUG: No retry logic
  // BUG: No request cancellation
  // BUG: No loading states
  // BUG: No request deduplication
}

export default new APIClient();

