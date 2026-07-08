# Lab Exercise: Building a Basic Web Server with Node.js

**Subject:** Web Technology / Internet Programming  
**Year:** Third Year  
**Duration:** 2 Hours  
**Prerequisite:** Basic JavaScript knowledge

---

## Objective

Build a simple web server using Node.js **without any external framework** (no Express, no libraries).  
By the end of this lab you will understand:

- What an HTTP server does
- How routing works (matching URLs to responses)
- How to serve HTML files
- The difference between GET and POST requests
- How to build a simple JSON API endpoint

---

## Pre-Lab Setup

1. Install **Node.js** from https://nodejs.org (LTS version)
2. Verify installation — open a terminal and type:
   ```
   node --version
   ```
   You should see something like `v20.x.x`

3. No `npm install` needed — this lab uses only built-in Node.js modules.

---

## File Structure

```
lab1/
├── server.js            ← main server (you study and modify this)
├── LAB_INSTRUCTIONS.md  ← this file
└── public/
    ├── index.html       ← Home page
    ├── about.html       ← About page
    └── form.html        ← Contact form
```

---

## How to Run

Open a terminal in the `lab1` folder and run:

```
node server.js
```

You will see:
```
Server running at http://localhost:3000
Press Ctrl+C to stop.
```

Open your browser and visit **http://localhost:3000**

---

## Part 1 — Study the Server Code (20 min)

Open `server.js` and answer the following questions in your lab notebook:

1. Which built-in Node.js modules are imported at the top?
2. What does `http.createServer()` do?
3. What does `server.listen(3000, ...)` do?
4. What is a **callback function**? Point to one in the code.
5. What does `req.url` give you? What does `req.method` give you?

---

## Part 2 — Test All Routes (15 min)

Run the server and visit each URL. Note what you see:

| URL | Method | Expected Response |
|-----|--------|-------------------|
| http://localhost:3000/ | GET | Home page |
| http://localhost:3000/about | GET | About page |
| http://localhost:3000/form | GET | Contact form |
| http://localhost:3000/api/hello | GET | JSON response |
| http://localhost:3000/xyz | GET | 404 error page |

Also open the terminal — you should see each request being logged. Why?

---

## Part 3 — Test the Form (10 min)

1. Visit http://localhost:3000/form
2. Fill in your name and a message, then click **Submit**
3. Observe the response page

Questions:
- What HTTP method does the form use?
- Where does the form data go? (Look at the `action` attribute in `form.html`)
- In `server.js`, which function receives the POST data? How does it parse it?

---

## Part 4 — Modify the Server (40 min)

Make the following changes to `server.js` and test each one:

### Task 4.1 — Add a new page
Add a new GET route `/team` that responds with a simple HTML page listing 3 team member names.

### Task 4.2 — Change the port
Change the server port from `3000` to `8080`. Restart the server and confirm it works.

### Task 4.3 — Extend the API
Modify the `/api/hello` route to also return your **name** and **roll number** in the JSON response.

Example expected output:
```json
{
  "message": "Hello from the API!",
  "time": "2024-...",
  "name": "Alice",
  "roll": "CS2101"
}
```

### Task 4.4 — Add form validation (Challenge)
In the `/submit` POST handler, check if the `name` field is empty.  
If it is, send back an error message instead of the success page.

---

## Part 5 — Viva Questions (Prepare answers)

1. What is the difference between a **web server** and a **web browser**?
2. What is HTTP? What does it stand for?
3. What is the difference between a **GET** request and a **POST** request?
4. What does **port 3000** mean? Why do we use it in development?
5. What is **JSON**? Why is it used in APIs?
6. What happens if you visit a route that doesn't exist? What HTTP status code is returned?
7. Can two applications use the same port on the same machine at the same time? Why or why not?

---

## Submission Checklist

- [ ] `server.js` with all Part 4 modifications
- [ ] Screenshot of the browser showing your `/team` page
- [ ] Screenshot of the `/api/hello` response with your name and roll number
- [ ] Written answers to Part 1 study questions
- [ ] Written answers to Viva Questions

---

## Key Concepts Summary

| Concept | What it means |
|---------|--------------|
| `http.createServer()` | Creates a server that listens for browser requests |
| `req` (request) | Contains info about what the browser asked for |
| `res` (response) | Used to send data back to the browser |
| `req.url` | The path the browser requested (e.g., `/about`) |
| `req.method` | GET or POST |
| `res.writeHead(200)` | Sets the HTTP status code (200 = OK, 404 = Not Found) |
| `res.end(...)` | Sends the final response and closes the connection |
| `fs.readFile()` | Reads a file from disk asynchronously |
