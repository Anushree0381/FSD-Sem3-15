const EventEmitter = require('events');

const myEmitter = new EventEmitter();


myEmitter.on('greet', () => {
    console.log("Hello! Welcome to Node.js");
});

// exit event
myEmitter.on('exit', () => {
    console.log("Goodbye! Exiting program...");
});

// Trigger event
myEmitter.emit('greet');
myEmitter.emit('exit');
