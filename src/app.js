const express = require('express');
const os = require('os');

const app = express();

// Variables de entorno
const NODE_ENV = process.env.NODE_ENV || 'development';
const VERSION = process.env.VERSION || '1.0.0';

// Endpoint 1: Página principal con info del sistema/entorno
app.get('/', (req, res) => {
  const info = {
    platform: os.platform(),
    arch: os.arch(),
    cpus: os.cpus().length,
    hostname: os.hostname(),
    nodeEnv: NODE_ENV,
    version: VERSION
  };

  res.send(`
    <html>
      <head>
        <title>SO CI/CD App</title>
      </head>
      <body>
        <h1>SO CI/CD App</h1>
        <h2>Información del sistema</h2>
        <ul>
          <li>Plataforma: ${info.platform}</li>
          <li>Arquitectura: ${info.arch}</li>
          <li>CPUs: ${info.cpus}</li>
          <li>Hostname: ${info.hostname}</li>
        </ul>
        <h2>Entorno</h2>
        <ul>
          <li>NODE_ENV: ${info.nodeEnv}</li>
          <li>VERSION: ${info.version}</li>
        </ul>
      </body>
    </html>
  `);
});

// Endpoint 2: /api/info
app.get('/api/info', (req, res) => {
  res.json({
    message: 'Información básica del sistema',
    platform: os.platform(),
    arch: os.arch(),
    nodeVersion: process.version,
    nodeEnv: NODE_ENV,
    version: VERSION
  });
});

// Endpoint 3: /api/env
app.get('/api/env', (req, res) => {
  res.json({
    NODE_ENV,
    VERSION,
    pid: process.pid
  });
});

module.exports = app;
