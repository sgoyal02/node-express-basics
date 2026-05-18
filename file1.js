const EventEmitter= require('events');  //class
const emitter= new EventEmitter();      //instance obj
var url="https://abc.example.com";

class Logger extends EventEmitter{          //extends name of parent/main class
 abc(msg){
    console.log(msg);
    this.emit('msgLogFile1', {id:1, url:"file1 url"});     //use this, instead of emitter
}

}

// const abc=(msg)=>{
//     console.log(msg);
// }
// emitter.emit('msgLog', {id:1, url:"file1 url"});
// module.exports.method1=abc;
// module.exports.endPoint= url;
module.exports=Logger;