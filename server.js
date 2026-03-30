const http = require('http');

const hostname = '0.0.0.0'; 
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>Projet Infra - Mariama BA</title>
        <style>
            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f9; color: #333; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
            .container { background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); text-align: center; border-top: 5px solid #2c3e50; }
            h1 { color: #2c3e50; }
            .status { color: #27ae60; font-weight: bold; }
            .info { margin-top: 20px; font-size: 0.9em; color: #7f8c8d; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🚀 Projet de Mariama BA</h1>
            <p>Master 1 : Télécommunications & Systèmes Distribués</p>
            <p class="status">● Serveur Web Opérationnel (VM2)</p>
            <div class="info">
                Infrastructure : Vagrant | Passerelle : VM1 | BDD : VM3
            </div>
        </div>
    </body>
    </html>
  `);
});

server.listen(port, hostname, () => {
  console.log('Serveur actif sur le port 3000');
});