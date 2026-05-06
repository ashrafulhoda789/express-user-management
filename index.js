const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

// middleware ->  Adds headers: Access-Control-Allow-Origin: *
app.use(cors());
app.use(express.json())

app.get('/', (req, res) =>{
    res.send('Hello from users world!!')
});

const users = [
    {id: 1, name: 'Jhon Doe', email: 'jhondoe@gmail.com'},
    {id: 2, name: 'Jhon Dim', email: 'jhondim@gmail.com'},
    {id: 3, name: 'Jim Doe', email: 'jimdoe@gmail.com'},
]

app.get('/about', (req, res)=>{
    res.send('About us');
})

app.get('/users', (req, res)=>{
    res.send(users)
})

app.post('/users', (req, res ) => {
    console.log('Data in the request', req.body);

    const newUser = req.body;
    newUser.id = users.length + 1;
    users.push(newUser);
    res.send({success: true, data: newUser, message: 'Users added successfully'})
})

app.listen(port, ()=>{
    console.log(`server is running on port ${port}`);
})