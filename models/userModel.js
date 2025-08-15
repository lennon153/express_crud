const db  = require ("../config/db");

async function findAll() {
    const [rows] = await db.query("SELECT * FROM users");
    return rows;
    
}

async function findById(id) {
    const [rows] = await db.query("SELECT * FROM users WHERE id = ?",[id]);
    return rows[0];
}

async function create(data) {
    const {name , email} = data;
    const [result] = await db.query("INSERT INTO users (name, email) VALUES (?, ?)",[name,email]);
    return result.insertId;
}   

async function update(id, data) {
    const {name, email} = data;
    const [result] = await db.query("UPDATE users SET name = ?, email= ? WHERE id = ? ", [name,email,id]);
}

async function remove(id) {
    await db.query("DELETE FROM users WHERE id = ? ", [id]);
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
}