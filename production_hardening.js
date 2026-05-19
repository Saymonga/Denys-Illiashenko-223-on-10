const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');

  res.setHeader('Access-Control-Allow-Origin', '*');

  // Handle OPTIONS /health
  if (req.method === 'OPTIONS' && req.url === '/health') {
    res.writeHead(204);
    return res.end();
  }

  try {
    if (req.method === 'GET' && req.url === '/health') {
      res.writeHead(200, {
        'Content-Type': 'application/json',
      });

      return res.end(JSON.stringify({ ok: true }));
    }

    if (req.method === 'GET' && req.url === '/boom') {
      throw new Error('Boom!');
    }

    res.writeHead(404, {
      'Content-Type': 'text/plain',
    });

    res.end('Not Found');
  } catch (error) {
    res.writeHead(500, {
      'Content-Type': 'text/plain',
    });

    res.end('Internal Server Error');
  }
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});