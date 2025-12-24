//express import
//monggose import
//cors import
//create app variable
//use express.json()
//use cors()
//establish the connectionc using mongoose
//create a schema
//derive the model using the schema
//start the server at port 3333




import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
const app=express();
app.use(express.json())
app.use(cors())


mongoose.connect('mongodb://127.0.0.1:27017/TodoApp')
.then(()=>console.log('mongodb connected'))
.catch(()=>console.log('error'))
const todoSchema= new mongoose.Schema({
    title:{
        required:true,
        type:String
    },
    discription:String,
    completed:Boolean,
    available:{
        type:Boolean,
        default:false

    }
})
  
const todoModel= mongoose.model('todos', todoSchema)    


app.post('/todo',async(req,res)=>{

    if(!req.body){
        res.status(400).send("Give the proper details");
    }
    const data=new todoModel(req.body);
    await data.save();
    res.status(201).send("Todo added successfully...");
});
app.get('/todo',async(req,res)=>{
    let data= await todoModel.find();
    res.json(data)
})
app.put('/todo/:id',async(req,res)=>{
    const id=req.params.id;
    const data=req.body;
    await todoModel.findByIdAndUpdate(id,data);
    res.send('Todo updated')
})
app.delete('/todo/:id',async(req,res)=>{
     const id=req.params.id;
    const data=req.body;
    await todoModel.findByIdAndDelete(id,data);
    res.send('Todo deleted')

})



app.listen(3333,()=>{
    console.log("Server started at  PORT 3333");
})


