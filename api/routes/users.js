//var express = require('express');
//var router = express.Router();

/* GET users listing. */
//router.get('/', function(req, res, next) {
//  res.send('respond with a resource');
//});

//module.exports = router;

//ar express = require('express');
//var router = express.Router();

//let users = [
  //{ id: 1, name: "Ayah" },
  //{ id: 2, name: "Sean" },
  //{ id: 3, name: "Rawad" }
//];

// GET /users
//router.get('/', function(req, res) {
 // res.json(users);
//});

// POST /users
//router.post('/', function(req, res) {
//  const newUser = {
//    id: users.length + 1,
 //   name: req.body.name
  //};

 // users.push(newUser);
 // res.status(201).json(newUser);
//});

//module.exports = router;


var express = require('express');
var router = express.Router();
const User = require('../models/User');

// GET /users -> lire tous les users
router.get('/', async function(req, res) {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async function(req, res) {
  try {
    console.log(req.body);

    const newUser = new User({
      username: req.body.username
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;