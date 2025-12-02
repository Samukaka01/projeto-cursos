 const mysql = require('mysql');

 const connMysql = () => {
    console.log('DB Connection running!')
        return mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'cursosdb'
        });
};

module.exports = () => {
    console.log('Autoload DB Connection running!');
    return connMysql;
};