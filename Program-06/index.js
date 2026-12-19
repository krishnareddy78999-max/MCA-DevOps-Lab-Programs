const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Program 6: Automated Docker Build Pipeline!');
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});
