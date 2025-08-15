const User = require("../models/userModel");

async function getAllUser  (req, res) {
    const users = await User.findAll();
    res.json(users);
}

async function getById(req,res) {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
}

async function createUser(req, res) {
        const id = await User.create(req.body);
        res.status(201).json({id,message:"User created"});

}

async function updateUser(req, res) {
    await User.update(req.params.id, req.body);
    res.json({message:"User updated"})
}

async function deleteUser(req,res) {
    await User.remove(req.params.id)
    res.json({message:"User deleted"})
}

module.exports = {
    getAllUser,
    getById,
    createUser,
    updateUser,
    deleteUser
}