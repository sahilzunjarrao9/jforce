const express=require('express');
const app=express();
const path=require('path')
const mysql=require('mysql2');
const { validate } = require('../MAJORPROJET/models/review');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const connection=mysql.createConnection({
    user:'root',
    password:'Sahil@7620007679',
    database:'itvedant',
    host:'localhost'

})


app.listen(3000,()=>{
    console.log("server start listenning");
})
app.get('/login', (req,res)=>{
    
res.sendFile(path.join(__dirname,'public','login.html'));

})

app.get('/home', (req,res)=>{
res.sendFile(path.join(__dirname,'public','home.html'));

})

app.get('/register', (req,res)=>{
res.sendFile(path.join(__dirname,'public','new.html'));
})

app.get('/newadd', (req,res)=>{
res.sendFile(path.join(__dirname,'public','newadd.html'));
})

app.get('/list', (req, res) => {

    connection.query('SELECT * FROM expense', (err, result) => {

        if (err) {
            return res.send("Error");
        }

        let html = `
        <html>
        <head>
            <title>Expense List</title>
        </head>
        <body>
            <h1>Expense List</h1>
            <table border="1">
                <tr>
                    <th>Task</th>
                    <th>Amount</th>
                    <th>Date</th>
                </tr>`;

        result.forEach(user => { html += `
            <tr>
                <td>${user.task}</td>
                <td>${user.amount}</td>
                <td>${user.cudate}</td>
            </tr>
            `;});

        html += `
            </table>
        </body>
        </html>
        `;

        res.send(html);
    });

});
app.post('/newuser', (req, res) => {
    const { username, password } = req.body;

    console.log(req.body);

    connection.query(
        'INSERT INTO username(username,password) VALUES (?,?)',
        [username, password],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.send(err);
            }

            res.send("Registration successfully");
        }
    );
});


 app.post('/added', (req, res) => {
     const { task, amount, date } = req.body;

     connection.query(
         'INSERT INTO expense(task, amount, cudate) VALUES (?, ?, ?)',
         [task, amount, date],
         (err, result) => {
             if (err) {
                 console.log(err);

             }

             res.send("task added successfully");
         }
     );
 });
 
