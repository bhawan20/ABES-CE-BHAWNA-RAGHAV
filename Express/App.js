// const express = require('express');
// const app = express();
// const port = 5000;
// app.get("/",(req,res) => {
//     res.send("this is my  first server");
// })
// app.get('/about',(req,res)=>{
//     res.send("<h1>this is my about page</h1>");
// })
// app.get('/image',(req,res)=>{
//     res.send(`<img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnSnSkWP5eAhSSbaq7Nmm3UiL7Qp-Qb365LA&s' height='300px' width='300px'></image>`);
// })
// app.listen(port, () => {
//     console.log(`Server is run at http://localhost:${port}`);
// })


// const express=require('express');
// const app=express();
// const port=5000;
// app.use(express.json());
// //data base(json)
// const students=[
//     {
//         id:1,
//         name:"deepak",
//         class:"B.tech"
//     },
//     {
//         id:2,
//         name:"alisha",
//         class:"M.tech"
//     }
// ]

// //data read(all dat read)
// app.get('/read',(req,res)=> {
//     // res.send(students);//for simple data send
//     try{
//         res.status(200).json({message:"show all data",data:students});//for json data send
//     }
//     catch(error){
//         res.status(500).json({message:"Internal server error",error:error.message});
//     }
// })

// //data read (for id) 
// app.get('/read/:id',(req,res)=>{
//     try{
//         const id = req.params.id;
//         const student = students.find(s=>s.id == id)
//         if(!student){
//             return res.status(404).json({message:"student not found", data: student});
//         }
//         else{
//             return res.status(200).json({message:"student found", students});
//         }
//     }
//     catch(error){    
//         res.status(500).json({message:"Internal server error", error:error.message});  // json is used 
//     }
// });

// //dat is create
// app.post('/add',(req,res)=>{
//     try{
//         const newstudent={
//             id:students.length+1,
//             ...req.body        //her data ke liye humko name:req.body.name,class:req.body.class and so on if we dont use this spread operator then we have to write all data one by one but with the help of spread operator we can write all data in one line
//         }
//         students.push(newstudent);
//         res.status(201).json({message:"student added successfully", data:newstudent});
//     }catch(error){
//         res.status(500).json({message:"Internal server error", error:error.message});
//     }
// })

// //data update
// app.put('/update/:id', (req,res)=>{
//     try{
//         const id = req.params.id;
//         const index=students.findIndex(s=>s.id == id);
//         if(index == -1){
//             return res.status(404).json({message:"student not found"});
//         }
//         else{
//             students[index]={
//                 ...students[index],
//                 ...req.body
//             }
//             return res.status(200).json({message:"student updated successfully", student:students[index]});
//         }
//     }
//     catch(error){
//         res.status(500).json({message:"Internal server error", error:error.message});
//     }
// })

// //data delete
// app.delete('/delete/:id', (req,res)=>{
//     try{
//         const id=req.params.id;
//         const index=students.findIndex(s=>s.id == id);
//         if(index== -1){
//             return res.status(404).json({message:"student not found"});
//         }
//         students.splice(index,1);
//         res.status(200).json({message:"student deleted successfully", data:students});

//     }
//     catch(error){
//         res.status(500).json({message:"Internal server error", error:error.message});
//     }
// })
// app.listen(port,()=>{
//     console.log(`Server is running on http://localhost:${port}`);
// })

// const express=require('express');  //import express module
// const app=express();               //create an instance of express   
// const port=8000;

// //data base (json)
// const students=[
//     {
//         id:1,
//         name:"mohan"
//     },
//     {
//         id:2,
//         name:"sohan"
//     }
// ]
// //api for read(READ)
// app.get('/read',(req,res)=>{
//     res.json(students);
// })

// //api for read(for id)
// app.get('read/:id',(req,res)=>{
//     const id =parseInt(req.params.id);
//     const std =students.find(s=>s.id === id);
//     if(!std){
//         res.status(404).json({message:"not found", data:std });
//     }
//     res.json(std);

// })

// //app for create(CREATE)
// app.post('/add',(req,res)=>{
//     const newdata={
//         id:students.length+1,
//         ...req.body
//     }
//     students.push(newdata);
//     res.json({message:"add data successfully", data:newdata});
// })

// //api for delete(DELETE)
// app.delete('/delete/:id', (req, res) => {
//     const id=parseInt(req.params.id);
//     students=students.filter(s=>s.id!==id);
//     res.json({message:"data delete successfully", data:students});
// })

// app.listen(port,(req,res)=>{
//     console.log(`Server is running on localost:http://localhost:${port}`);  //start the server and listen on the specified port // ${port} is a template literal that allows us to embed the value of the port variable in the string
// })









//MAM :
// import http from "http";
// const port=8800;
// const server =http.createServer((req,res)=>{
//     if (req.url === "/favicon.ico") return;
//      if (req.url === "/login"){
//          res.end("login page");
//      }
//      else{
//         res.end("page not matched");
//      }
//     console.log(req.url);
//     res.end("server is live")
// })
// server.listen(port,()=>console.log(`server is running at http://localhost:${port}`));


//correct code for http module
5
// const http = require('http');
// const PORT = 8000;

// http.createServer((req, res) => {
//     console.log("request received");
//     res.end("server is live");
// }).listen(PORT, () => {
//     console.log(`Server is running on http://localhost:${PORT}`);
// });

// import { json } from "express";
// import http from "http";
// const port=8800;
// const server =http.createServer((req,res)=>{
//     if (req.url === "/favicon.ico") return;
//      if (req.url === "/login" && req.method ==="post"){
//         let body="";
//          req.on("data",(data)=>{
//             body+=data.tostring();
//          })
//          req.on("end",()=>{
//             const userdata =json.stringify(body);
//             const response=login(userdata,);
//             res.writeHead(200,{"content-type":"application/json"});
//             res.end(json.stringify(response));
//          })
//      }
//      else{
//         res.end("page not matched");
//      }
//     console.log(req.url);
//     res.end("server is live")
// })
// server.listen(port,()=>console.log(`server is running at http://localhost:${port}`));