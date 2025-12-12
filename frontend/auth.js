// Authentication module with mobile bugs

class AuthService {
  constructor() {
    // BUG: localStorage not available in some mobile contexts
    this.storage = localStorage;
  }

  async login(email, password) {
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      // BUG: No response status check!
      // Assumes success even if response is 401/500
      
      // BUG: iOS Safari has issues with localStorage in private mode
      // This will throw error and crash the app
      this.storage.setItem('token', data.token);
      
      // CRITICAL BUG: Accessing property without null check
      // If data.user is undefined, this crashes on iOS
      this.storage.setItem('userId', data.user.id);
      
      // BUG: No try-catch for localStorage quota exceeded
      this.storage.setItem('userData', JSON.stringify(data.user));

      return { success: true };
    } catch (error) {
      // BUG: On iOS, this catches localStorage errors but treats them as auth errors
      console.error('Login failed:', error);
      
      // BUG: Returning undefined instead of clear error
      // Causes "Cannot read property of undefined" in calling code
    }
  }

  // BUG: No token refresh mechanism
  getToken() {
    // BUG: Can throw in iOS private mode
    return this.storage.getItem('token');
  }

  // BUG: Logout doesn't invalidate token on server
  logout() {
    // BUG: Can fail silently on iOS
    this.storage.clear();
  }

  // BUG: No token expiration check
  isAuthenticated() {
    return !!this.getToken();
  }
}

export default new AuthService();

