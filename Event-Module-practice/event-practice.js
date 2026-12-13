const EventEmitter = require('events');
const emitter = new EventEmitter();

emitter.on('greet',()=>{
    console.log('Hello, Zakarya!');
})

emitter.emit('greet');

emitter.on('order' , ()=>{
    console.log("Order Recievd!");
})

emitter.on('order' , ()=>{
        console.log("Preparing Order...");
    
})

emitter.on('order' , ()=>{
    setTimeout(()=>{
        console.log("Order completed");
    },3000)
})

emitter.emit('order');

emitter.on('login',(name)=>{
    console.log(`User ${name.name} has logged in at `,new Date().toLocaleTimeString())
})

emitter.emit('login',{ name : "Zakarya"})