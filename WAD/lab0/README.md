# lab0 — Simple Web Server

A minimal Node.js web server using only the built-in `http` module (no frameworks).

## Run it

```
node server.js
```

Then open http://localhost:3000/ in your browser.

## Routes

- `/` — greeting page
- `/about` — plain text info
- anything else — 404

## Try it yourself

- Add a new route, e.g. `/hello/:name` style behavior using `req.url` parsing.
- Change the response content type to JSON and return `{ message: "hi" }`.
- Add a POST route that reads request body data.
