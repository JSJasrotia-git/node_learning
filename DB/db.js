const pgsqlPool = require("pg").Pool;
const pool = new pgsqlPool({
    host:"localhost",   // Postgres ip address[s] or domain name[s]
    port:"5432",          // Postgres server port[s]
    database:"node_test",            // Name of database to connect to
    user:"postgres",            // Username of database user
    password:"password",    // Password of database user
    max:10
});

//table name is user..column names: id (number), name, age
pool.connect((err, connection)=>{
    if(err) throw err;
    console.log(`Connection to DB created`);
    connection.release();

})

module.exports = pool;
