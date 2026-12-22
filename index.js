// import { createServer } from 'node:http';
// import { readFile } from 'node:fs/promises';

// const hostname = 'localhost';
// const port = 8080;

// const server = createServer(async (req, res) => {
//   let fileName;

//   if (req.url === '/') {
//     fileName = 'index.html';
//   } else if (req.url === '/about') {
//     fileName = 'about.html';
//   } else if (req.url === '/contact-me') {
//     fileName = 'contact-me.html';
//   } else {
//     fileName = '404.html'
//     res.statusCode = 404;
//   }

//   try {
//     const content = await readFile(fileName);
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/html');
//     res.end(content);
//   } catch (err) {
//     res.statusCode = 500;
//     res.end('Server error');
//   }
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

import express from "express";

const app = express();

const sendPage = (res, file) =>
  res.sendFile(file, { root: import.meta.dirname });

app.get("/", (req, res) => sendPage(res, "index.html"));
app.get("/about", (req, res) => sendPage(res, "about.html"));
app.get("/contact-me", (req, res) => sendPage(res, "contact-me.html"));

app.use((req, res) => sendPage(res.status(404), "404.html"));

app.listen(8080, (error) => {
  if (error) throw error;
  console.log("Listening on port 8080");
});