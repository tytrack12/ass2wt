



var express = require("express");
var router = express.Router();


const users = [
 { id: 1, name: "Alice" },
 { id: 2, name: "Brian" },
 { id: 3, name: "Charlie" }
];


router.get("/users", function(req, res) {
    res.json(users);
});

router.get( "/", function(req, res, next) {

    res.send("API is working properly");

});

module.exports = router;