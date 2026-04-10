const mongoose = require('mongoose');
// Define the schema
const TaskSchema = new mongoose.Schema({
title: {
type: String,
required: true
},
completed: {
type: Boolean,
default: false
}
});
// Create a model from the schema
module.exports = mongoose.model('Task', TaskSchema)
const UserSchema = new mongoose.Schema({
username: {
    type: String,
    required: [true, "Username is h required"],
    unique: true,
    trim: true
},
email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    trim: true
}
});