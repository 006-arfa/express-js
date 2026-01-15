// import express

//common js
//const express = require ("express")

//module
import express from "express"

const app = express();
import mysql from "mysql2/promise"

const db = mysql.createPool({
    host : "localhost",
    user : "root",
    password : "",
    database : "db_belajar"
});

//inisialisasi express

// const port = 3000;

app.use(express.json());

//get
// app.get("/", (req, res) => {
//     res.send("Hello World :)!")
// })

// app.post("/users", (req, res) => {
//     const {nama, email} = req.body;
//     res.status(201).json({
//         id : 2,
//         nama,
//         email
//     })
// })


// app.get("/users", (req, res) => {
//     res.json({
//         id : 1,
//         nama : "dummy_on/users",
//         email : "dummy_on/users@gmail.com"
//     })
// })

//GET  
app.get("/users", async (req, res) => {
    try {
        const sql = "SELECT * FROM users";
        const [rows] = await db.query(sql);
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error : error.message})
    }
});

app.get("/users/:id", async (req, res) => {
    try {
        const {id} = req.params;
        const sql = "SELECT * FROM users WHERE id = ?";
        const [rows] = await db.query(sql, [id]);

        if (result.length === 0)
            res.status(404).json({ msg : `User tidak ditemukan`});
        res
            .status(200)
            .json({ msg : `Data id : ${id} : ${rows[0].name}`, data : rows[0]});
    } catch (error) {
        res.status(500).json({ error : err.message});
    }
});

app.post("/users", async (req, res) => {
    try {
        const {name} = req.body;
        const sql = "INSERT INTO users (name) VALUES (?)";
        const [result] = await db.query(sql,[name]);
        res.status(201).json({
            id : result.insertId,
            name : name
        });
    } catch (error) {
        res.status(500).json({ error : err.message});
    }
});

app.put("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        const sql = "UPDATE users SET name = ? WHERE id = ?";
        const [results] = await db.query(sql, [name, id]);
    res.status(202).json({ message: `User with id ${id} updated`, results });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

app.delete("/users/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const sql = "DELETE FROM users WHERE id = ?";
        const [del] = await db.query(sql, [id]);
        res.status(200).json({ message: `User with id ${id}` });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});


//POST
// app.post("/users", (req, res) => {
//     const {id, nama, email} = req.body
//     res.status(201).json({ id: id + 1, nama : nama, email : email})
// })

//PUT
// app.put("/users/:id", (req, res) => {
//     const {id} = req.params
//     res.json({ msg: `User ${id} updated : `,})
// })

//running server be
app.listen(3000, () => {
    console.log(`Server running on : http://localhost:3000`)
})

// app.listen(port, () => {
//     console.log(`Server running on : http://localhost:${port}`)
// })
