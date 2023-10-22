var mysql = require('mysql');
var connection = mysql.createConnection(
    {
        host: 'localhost', //running on this computer
        port: '3306',
        user: 'root',
        password: 'Dominic.78', //personal password
        database: 'restaurant_review'
    }
);

connection.connect(err => { //testing
    if (err) throw err;
    console.log('Connected to DB');
});
module.exports = connection;