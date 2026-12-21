import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const hostname = 'localhost';
const port = 8080;

const server = createServer(async (req, res) => {
  let fileName;

  if (req.url === '/') {
    fileName = 'index.html';
  } else if (req.url === '/about') {
    fileName = 'about.html';
  } else if (req.url === '/contact-me') {
    fileName = 'contact-me.html';
  } else {
    fileName = '404.html'
    res.statusCode = 404;
  }

  try {
    const content = await readFile(fileName);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    res.end(content);
  } catch (err) {
    res.statusCode = 500;
    res.end('Server error');
  }
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});