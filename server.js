// Сигнальный сервер для игры ОСКОЛКИ.
// Он только "знакомит" игроков, чтобы они установили прямое соединение.
// Трафик игры через него НЕ идёт — нагрузка минимальная, бесплатного тарифа хватает с запасом.

const express = require('express');
const { ExpressPeerServer } = require('peer');

const app = express();
const PORT = process.env.PORT || 9000;

// корневая страница — чтобы было видно, что сервер жив
app.get('/', (req, res) => {
  res.send('OSKOLKI signaling server is running ✅');
});

const server = app.listen(PORT, () => {
  console.log('OSKOLKI server listening on port ' + PORT);
});

// PeerJS сигнальный эндпоинт по пути /peerjs (его же указывает игра)
const peerServer = ExpressPeerServer(server, {
  allow_discovery: true
});

app.use('/peerjs', peerServer);

peerServer.on('connection', (client) => {
  console.log('peer connected: ' + client.getId());
});
peerServer.on('disconnect', (client) => {
  console.log('peer disconnected: ' + client.getId());
});
