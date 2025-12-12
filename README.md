# Buggy Test Repo - For Testing Your Focus Mode Dashboard

This folder contains intentionally bad code to create a test repository on GitHub. Use it to generate issues and test your dashboard!

## Quick Setup

### 1. Create a New GitHub Repository
```bash
# On GitHub, create a new repo called "buggy-test-app" (or any name)
```

### 2. Push This Code to GitHub
```bash
cd /Users/noahbarbaros/Downloads/testinter/TEST_REPO_SETUP
git init
git add .
git commit -m "Initial commit with bugs"
git branch -M main
git remote add origin https://github.com/noahbarbaros/buggy-test-app.git
git push -u origin main
```

### 3. Create Test Issues

Go to your new repo's Issues tab and create these issues:

---

## Issue 1: Critical Memory Leak in User Service

**Title:** Memory leak causing server crashes  
**Labels:** `critical`, `bug`  
**Assign to:** yourself

**Description:**
```
The UserService is leaking memory due to unclosed database connections.
See lines 15-20 in backend/userService.js

Steps to reproduce:
1. Start the server
2. Create 100+ users
3. Watch memory usage climb
4. Server crashes after ~500 users

Expected: Memory should be freed after each operation
Actual: Memory keeps growing until crash
```

---

## Issue 2: XSS Vulnerability in Search

**Title:** XSS vulnerability in search input field  
**Labels:** `critical`, `security`, `bug`  
**Assign to:** yourself

**Description:**
```
User input is not sanitized in the search component, allowing XSS attacks.
See frontend/SearchBar.jsx line 8

Reproduction:
1. Navigate to /search
2. Enter: <script>alert('XSS')</script>
3. Script executes

This is a critical security issue that needs immediate attention.
```

---

## Issue 3: Race Condition in Payment Processing

**Title:** Race condition causing duplicate charges  
**Labels:** `bug`, `urgent`, `high priority`  
**Assign to:** yourself

**Description:**
```
Payment processing has a race condition that can result in duplicate charges.
See backend/paymentService.js lines 45-60

Steps to reproduce:
1. Initiate payment
2. Click "Pay Now" rapidly multiple times
3. User gets charged twice

This is costing us money and customer trust.
```

---

## Issue 4: Database Query Performance Issue

**Title:** Slow database queries on user dashboard  
**Labels:** `bug`, `performance`  
**Assign to:** yourself

**Description:**
```
The getUserDashboard query is extremely slow with 1000+ records.
See backend/database.js line 89

Current query uses SELECT * without indexes.
Query takes 5+ seconds to load.

Need to:
- Add proper indexes
- Limit SELECT fields
- Implement pagination
```

---

## Issue 5: Broken Authentication on Mobile

**Title:** Login fails on iOS devices  
**Labels:** `bug`, `mobile`  
**Assign to:** yourself

**Description:**
```
Users on iOS cannot log in. Desktop works fine.

Error in console: "Cannot read property 'token' of undefined"
See frontend/auth.js line 34

Affects: iPhone 12+, iOS 15+
Priority: Affects 30% of our users
```

---

## Issue 6: Missing Error Handling

**Title:** App crashes when API returns 500  
**Labels:** `bug`, `critical`  
**Assign to:** yourself

**Description:**
```
The app crashes completely when any API endpoint returns a 500 error.
No error boundary, no graceful degradation.

See frontend/api/client.js - missing try/catch blocks

User experience: White screen of death
Expected: Error message with retry option
```

---

After creating these issues, go back to your Focus Mode dashboard and click **Refresh**!

