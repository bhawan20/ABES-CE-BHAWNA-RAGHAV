const cors = require('cors');
const express= require('express');
const app = express();
const port = 8080;

app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/about', (req, res) => {
    const students=[
        {id:1, name:'John', age:22},
        {id:2, name:'Jane', age:24},
        {id:3, name:'Jim', age:21},
        {id:4, name:'Jill', age:23},
        {id:5, name:'Jack', age:25}
    ];
    res.json(students);
    
});

app.get('/contact', (req, res) => {
    res.send('Contact : 9897128889');
});

app.listen(port, () => {
  console.log(`Server is running on: http//localhost:${port}`);
});