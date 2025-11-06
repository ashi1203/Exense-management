const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.urlencoded({
    extended: true
}))

app.use(express.json());
app.use(cors());

const port = 4000;

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "NewPassword",
    database: "expense_management"
});

db.connect(error => {
    if(error){
        console.error(error.message);
    }
    else{
        console.log("Database Connected");
    }
})

let view = "SELECT * FROM expenses";
let del = "DELETE FROM expenses where id = ?";
let insert = "INSERT INTO expenses(category, description, amount, date) VALUES (?,?,?,?)";
let update = "UPDATE expenses SET category = ?, description = ?, amount = ?, date = ? Where id = ?" ;

app.get('/api/expenses', (req, res) =>{
    db.query(view, (error, result) => {
        if(error){
            console.error("SQL Error:", error.message);
            return res.status(500).json({error: error.message});
        }
        else{
            res.send(result);
        }
    });
})

app.post('/api/expenses', (req, res) =>{
    const {category, description,amount, date} = req.body;
    db.query(insert, [category, description,amount, date], (error, result)=>{
        if(error){
            return res.status(500).json({error: "Database Query Failed"});
        }
        else{
            res.send(result);
        }
    })
});

app.put('/api/expenses/:id', (req, res) =>{
    const {id} = req.params;
    const {category, description,amount, date} = req.body;
    db.query(update, [category, description, amount, date, id], (error, result) => {
        if(error){
            return res.status(500).json({error: "Update failed"});
        }
        else{
            res.json({message: "Expense updated successfully"});
        }
    })
});

app.delete('/api/expenses/:id', (req, res) =>{
    const {id} = req.params;
    db.query(del, [id], (error, result) =>{
        if(error){
            console.error("SQL Error", error.message);
            return res.status(500).json({error: "Database query failed"});
        }
        else{
            res.json({message: "Expense Deleted Successfully", result});
        }
    })
});

app.listen(port, (error)=>{
    if(error){
        console.error(error.message);
    }
    console.log("Server is running on port", port);
})