// Database queries with performance issues

const db = require('pg');

class Database {
  constructor() {
    this.pool = new db.Pool({
      host: 'localhost',
      database: 'myapp',
      // BUG: Hardcoded credentials in source code!
      user: 'admin',
      password: 'password123',
      max: 10 // BUG: Too small for production load
    });
  }

  // BUG: No connection pooling, creates new connection every time
  async connect() {
    return await this.pool.connect();
  }

  // CRITICAL BUG: N+1 query problem
  async getUserDashboard(userId) {
    const user = await this.query('SELECT * FROM users WHERE id = $1', [userId]);
    
    // BUG: Loading ALL posts without pagination
    const posts = await this.query('SELECT * FROM posts WHERE user_id = $1', [userId]);
    
    // BUG: N+1 query - fetching comments for each post individually!
    for (let post of posts) {
      // This creates hundreds of individual queries!
      post.comments = await this.query(
        'SELECT * FROM comments WHERE post_id = $1',
        [post.id]
      );
      
      // BUG: Another N+1 for comment authors!
      for (let comment of post.comments) {
        comment.author = await this.query(
          'SELECT * FROM users WHERE id = $1',
          [comment.author_id]
        );
      }
    }

    // BUG: No indexes on foreign keys
    // BUG: No LIMIT clause
    // BUG: Loading everything into memory
    return { user, posts };
  }

  // BUG: No prepared statements - SQL injection risk
  async query(sql, params) {
    const client = await this.connect();
    try {
      // BUG: No query timeout - can hang forever
      return await client.query(sql, params);
    } catch (error) {
      // BUG: Logging sensitive data
      console.log('Query failed:', sql, params, error);
      throw error;
    }
    // BUG: Client never released back to pool!
  }
}

module.exports = new Database();

