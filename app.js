const express= require('express');
const cors= require('cors');
const PORT=3000;
const app= express();
const fs= require('fs/promises');
app.use(express.json()); //for json pay load parse-req.body
app.use(cors());

const path= require('path');
const DB_PATH= path.join(__dirname, 'bookDB.json');
console.log(DB_PATH);

//file ops
const getBooks=async()=>{
    const resData= await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(resData||'[]');
}
const saveBooks=async(data)=>{
    const res= await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

//--crud ops

//get all
app.get('/api/books', async(req,res,next)=>{
    try{
        const data= await getBooks();
        res.status(200).json({success:true, length:data.length, data});
    }catch(err){
        next(err);
    }
})

//get byId
app.get('/api/books/:id', async(req, res, next)=>{
    try{
        const data= await getBooks();
    const book= data.find((b)=>b.id === req.params.id);
    if(!book){
        const customErr= new Error(`Book not found for id: ${req.params.id}`);
        customErr.statusCode=404;
        throw customErr;
    }
    res.status(200).json({success: true, data:book});
    } catch(err){
        next(err);
    }
})

//add book
app.post('/api/books', async(req, res, next)=>{
    try{
        const newData=req.body;
        console.log("newData: ", newData);
        if(!newData.title || !newData.author){
            const err= new Error('Validation fail');
            err.statusCode=400;
            throw err;
        }
        const bookObj={
            id:Date.now().toString(), title: newData.title, 
            author: newData.author, isAvailable: true, genre: newData.genre||'-'
        }
        const existBooks= await getBooks();
        existBooks.push(bookObj);
        await saveBooks(existBooks);
        res.status(201).json({success: true, msg:'Book added.', data:bookObj})
    }catch(err){
        next(err);
    }
})

//update
app.put('/api/books/:id', async(req, res, next)=>{
    try{
        const allBooks= await getBooks();
        const findIdx= allBooks.findIndex((b)=>b.id === req.params.id);
        if(findIdx===-1){
            const customErr= new Error(`Book not found with id: ${req.params.id}`);
            customErr.statusCode=404;
            throw customErr;
        }
        const {title, author, genre, isAvailable}= req.body;
        const bookObj= allBooks[findIdx];
        allBooks[findIdx]={
            ...bookObj,
            title: title|| bookObj.title, author: author|| bookObj.author, 
            genre: genre|| bookObj.genre, isAvailable:isAvailable!==undefined? isAvailable: bookObj.isAvailable
        }
        await saveBooks(allBooks);
        res.status(200).json({succes: true, msg:'Book updated.', data: allBooks[findIdx]})
    }catch(err){
        next(err);
    }
})

//del
app.delete('/api/books/:id', async(req, res, next)=>{
    try{
        const allBooks= await getBooks();
        const findBook= allBooks.some((b)=>b.id === req.params.id);
        if(!findBook){
            const err= new Error(`Delete failed as book not found with id: ${req.params.id}`);
            err.statusCode=404;
            throw err;
        }
        const filteredBooks= allBooks.filter((b)=>b.id!==req.params.id);
        await saveBooks(filteredBooks);
        res.status(200).json({success: true, msg:"Book del success"})
    }catch(err){
        next(err);
    }
})

//global err custom
app.use((err, req, res, next)=>{
    console.error("global catch: ", err.stack, err.message);
    res.status(err.statusCode||500).json({success: false,
        msg: err.message||'Internal server err',
        statusCode: err.statusCode||500
    })
})


app.listen(PORT, ()=>console.log("books api listening on: ", PORT))