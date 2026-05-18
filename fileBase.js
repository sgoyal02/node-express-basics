const file= require('fs/promises');
const path= require('path');

 const logFile= path.join(process.cwd(), 'systemLog.txt')

const pathTest=async()=>{
    try{
        await file.writeFile(logFile, 'init log\n');
        console.log("init log done");
        await file.appendFile(logFile, 'log1 next');
        console.log("append log done");
        const r= await file.readFile(logFile, 'utf-8');
        console.log(r);
    } catch(err){
        console.log("err in file test: ", err);
    }
}

pathTest();