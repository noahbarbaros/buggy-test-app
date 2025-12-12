// BUG: Memory leak - database connections are never closed!
class UserService {
  constructor() {
    this.users = [];
  }

  async createUser(userData) {
    // BUG: Opening new connection but never closing it
    const connection = await database.connect();
    
    // BUG: No try-catch, will crash on error
    const user = await connection.query(
      'INSERT INTO users VALUES ($1, $2, $3)',
      [userData.name, userData.email, userData.password] // BUG: Storing plaintext password!
    );
    
    // BUG: Connection never closed - MEMORY LEAK!
    this.users.push(user);
    return user;
  }

  // BUG: No pagination - will load ALL users into memory
  async getAllUsers() {
    const connection = await database.connect();
    return await connection.query('SELECT * FROM users'); // BUG: No LIMIT clause
  }

  // BUG: SQL injection vulnerability
  async findUserByEmail(email) {
    const connection = await database.connect();
    // CRITICAL: SQL injection possible here!
    return await connection.query(
      `SELECT * FROM users WHERE email = '${email}'`
    );
  }
}

module.exports = UserService;

