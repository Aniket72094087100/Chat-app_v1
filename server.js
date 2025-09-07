const express = require('express');
const { createServer } = require('node:http');
const { join } = require('node:path');
const { Server } = require('socket.io');
const app = express();

const server = createServer(app);
const io = new Server(server, {
    connectionStateRecovery: {}
});
const PORT = process.env.PORT || 3000;

//Note:- insted of join using path.resolve also works here.

app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'index.html'));
});

//Spcket.io code
io.on('connection', (client) => {
    console.log(`a user connected`, client.id);

    io.emit('chat message', {
        id: client.id,
        color: client.color,
        message: 'A user connected'
    });

    client.on('disconnect', () => {
        console.log('User disconnected', client.id);
    });

    client.on('chat message', (msg) => {
        //console.log('message: ' + msg);
        io.emit('chat message', {
            id: client.id,
            color: client.color,
            message: msg
        });
    });
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
