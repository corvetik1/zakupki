/**
 * Healthcheck скрипт для Docker контейнера backend
 * Проверяет доступность API и подключение к базе данных
 */

const http = require('http');

const options = {
  host: 'localhost',
  port: process.env.PORT || 4000,
  path: '/api/health',
  timeout: 2000,
  method: 'GET'
};

const request = http.request(options, (res) => {
  console.log('STATUS: ' + res.statusCode);
  if (res.statusCode === 200) {
    process.exit(0);
  } else {
    process.exit(1);
  }
});

request.on('error', (err) => {
  console.log('ERROR: ' + err.message);
  process.exit(1);
});

request.on('timeout', () => {
  console.log('ERROR: timeout');
  request.destroy();
  process.exit(1);
});

request.end();
