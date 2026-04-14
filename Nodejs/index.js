//http server create
// const http = require("http");

// const myserver = http.createServer((req, res) => {
  // console.log("server 1");
  // res.end("hello from server 1");
//   if (req.url == "/") {
//     res.end("This is my home page");
//   } else if (req.url == "/about") {
//     res.end("This is my about us page");
//   } else {
//     res.end("404 Page is not found");
//   }
// });

// myserver.listen(8000, () =>{
//      console.log("server is run");
// });

// const express = require('express');
// const multer = require('multer');

// const app = express();

// // multer setup (use ho raha hai, upload nahi karwa rahe)
// const storage = multer.diskStorage({
//     destination: 'uploads/',
//     filename: (req, file, cb) => {
//         cb(null, file.originalname);
//     }
// });
// const upload = multer({ storage });

// // static folder for image
// app.use('/uploads', express.static('uploads'));

// // HOME
// app.get('/', (req, res) => {
//     res.send(`
//         <h1>ABES Engineering College</h1>
//         <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwg-fjaASXcjdvpN0O00byk_cUquMk7LY2Aw&s"width="300">
//     `);
// });

// // ABOUT
// app.get('/about', (req, res) => {
//     res.send("<h1>We are students</h1>");
// });

// CLASS
// app.get('/class', (req, res) => {
//     res.send("<h1>CE-A</h1>");
// });

// // ERROR
// app.use((req, res) => {
//     res.status(404).send("<h1>404 Page Not Found</h1>");
// });

// app.listen(8000, () => {
//     console.log("Server running on port 8000");
// });

// syn chronous file system:

// const fs=require('fs');
// fs.writeFileSync("./IT-A.txt","we are students of IT-A "); //this is the write function of syn
// fs.writeFileSync("./IT-ABES.txt","ABES provide btech,mtech ");

// const fs=require('fs');
// const result=fs.readFileSync("./IT-A.txt","utf-8"); //this is the read function of syn
// console.log(result);

// asynchronous file system:
// const fs=require('fs');
// fs.writeFile("./CE-B.txt","we are students of CE-B ",()=> { })//this is the write function of asyn
// fs.readFile("./CE-B.txt","utf-8", (err, result) => {
//     if(err){
//         console.log("error", err);
//    } else {
//         console.log("result", result);
//     }

// })
  
// const fs = require('fs'); //for copy
// fs.cpSync("IT-A.txt","A.txt");

// const fs=require('fs');
// fs.appendFileSync("./IT-A.txt",`and we are coder`);
// fs.unlinkSync("./IT-A");


// async function

// const fs=require('fs');
// fs.cp("CE-A.txt","CE-B.txt", (err) => { 
//     if(err){
//         console.log("error",err);
//     }
//     else{
//         console.log("result","file copied successfully");
//     }
// });
// const fs=require('fs');
// fs.appendFile("./CE-A.txt",`and we are coder`, (err) => {
//     if(err){
//         console.log("error",err);
//     }
//     else{
//         console.log("result","BTS ARMY");
//     }
// });


//OS MODULE
// const os=require('os'); //for operating system module
// console.log("platform",os.platform());
// console.log("user",os.userInfo);
// console.log("version",os.arch());  
// console.log("free memory",os.freemem(),"bytes");
// console.log("total memory",os.totalmem(),"bytes");
// console.log("system update",os.uptime(),"seconds");
// console.log("hostname",os.hostname());

// const http=require("http");
// const fs=require('fs');
// const home=fs.readFileSync('./a.html');
// const myserver=http.createServer((req,res)=> {
//   res.statusCode=200;
//   //  res.setHeader('Content-type','text/plain');
//   //  res.end("hello world");
//   res.end(home);
// })
// myserver.listen(8000,()=> console.log("server  is running on port 8000"))








// const fs = require("fs");

// const file = "data.json";

// // Read Data
// function readData() {
//     return JSON.parse(fs.readFileSync(file));
// }


// const fs = require("fs");

// const file = "data.json";

// // File read karo
// let users = JSON.parse(fs.readFileSync(file, "utf-8"));

// // Jis id ko delete karna hai
// let idToDelete = 3;

// // Check karo user exist karta hai ya nahi
// let found = false;

// for (let i = 0; i < users.length; i++) {
//     if (users[i].id === idToDelete) {
//         users.splice(i, 1);   // delete
//         found = true;
//         break;
//     }
// }

// // If-Else concept
// if (found) {
//     fs.writeFileSync(file, JSON.stringify(users, null, 2));
//     console.log("User Deleted Successfully");
// } else {
//     console.log("User Not Found");
// }

// const http = require("http");
// const fs = require("fs");

// const filePath = "./data.json";

// // 🔹 READ FUNCTION
// function readData() {
//     const file = fs.readFileSync(filePath, "utf-8"); // read file
//     const data = JSON.parse(file);                   // convert string to object
//     return data;
// }


// // 🔹 WRITE FUNCTION
// function writeData(data) {
//     const jsonData = JSON.stringify(data, null, 2); // convert object to string
//     fs.writeFileSync(filePath, jsonData);           // write to file
// }
// //READ
// const currentData = readData();
// console.log("Before Write:", currentData);

// // WRITE (Add new student)
// currentData.students.push({
//     id: Date.now(),
//     name: "Alisha",
//     age: 20,
//     class: "BTech"
// });

// writeData(currentData);

// console.log("Data Written Successfully");

// function deleteStudent(id) {
//     const data = readData();

//     data.students = data.students.filter(s => s.id !== id);

//     writeData(data);

//     console.log("Student Deleted");
// }
// deleteStudent(1771483827984);


// function deleteStudentByName(name) {
//     const data = readData();

//     const newData = data.students.filter(s => s.name !== name);

//     if (newData.length === data.students.length) {
//         console.log("Student Not Found");
//         return;
//     }

//     data.students = newData;

//     writeData(data);

//     console.log("Student Deleted Successfully");
// }
// deleteStudentByName("abc");

// // ✅ UPDATE BY NAME
// function updateStudentByName(name, newData) {

//     const data = readData();

//     const student = data.students.find(s => s.name === name);

//     if (!student) {
//         console.log("Student Not Found");
//         return;
//     }

//     // Update fields
//     if (newData.name) student.name = newData.name;
//     if (newData.age) student.age = newData.age;
//     if (newData.class) student.class = newData.class;

//     writeData(data);

//     console.log("Student Updated Successfully");
// }


// // 🔹 CALL FUNCTION
// updateStudentByName("Bhawna Raghav", {
//     age: 22,
//     city :"noida"
// });


