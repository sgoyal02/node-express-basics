// const { abc } = require("./file1");

// var msg=abc("exported module");

//---path module
const path= require('path');
var pathOb= path.parse(__filename);
console.log(pathOb);

//---os module
const os= require('os');
console.log(os.freemem(), os.totalmem(), os.uptime())

//---fs module
const fs= require('fs');
//readdir, readdirSync: to read all files and folder from curr folder- string array res
    //sync
    // const files=fs.readdirSync('./') 
    // console.log(files)

    //async method: arguements- (path, callback func): callback fun- to execute when async op complete
    //callback fun arguements- (err, result)
    const files2= fs.readdir('./', function(err, res){
        if(err) console.log("Err: ", err)
        else console.log("res: ", res);
    });  

//---events module
  // for class naming, first letter of every word: uppercase
  //class- a wrapper/container of diff properties, and functions
const EventEmitter= require('events');
//to use class- create its instance obj
const emitter= new EventEmitter();

//emit()- to raise event, argument: event name
//with raising, need to register listener(function) to listen to this event: on(), addlistener()
//listener define before emit : in callback fun- argument is what event emits it receives that
emitter.on('msgLog', function(e){  //name argument- e/eventArg mostly, arow function: (e)=>{}
    console.log("listerner called: ", e)
});
emitter.emit('msgLog')  //with this other argument optional- event 
emitter.emit('msgLog', {id:1, url:"and"})


//listeneing from diff files:
const Logger= require('./file1');
const ab= new Logger();
ab.on("msgLogFile1", (e)=>{
    console.log("listening file1: ", e);
})
ab.abc("custom msg neede before event")


//---http module
const http= require('http');
// const server= http.createServer();   //this server is event emitter
// server.on('connectServer', (socket)=>{
//     console.log('listeneeing on port: ', socket);
// })
// server.listen(8080);
// console.log("listen 8080")

//pass callback function in server itself:
const server = http.createServer((req, res)=>{
    if(req.url === '/'){res.write("hey world"); res.end();}
    if(req.url==='/items'){res.write(JSON.stringify([1,2,3])); res.end();}
})
server.listen(3000);
console.log("listening 3000")