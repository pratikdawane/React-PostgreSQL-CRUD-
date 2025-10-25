const { Client } = require("pg")

const con = new Client({
    host: "localhost",
    port: 5432,
    database: "mydb",  
    user: "postgres",
    password: "root"   
});

con.connect()
  .then(() => console.log("Connected Database "))
  .catch(err => {
    console.log( "Connection failed " )
    console.log("Error:", err.message)
    
  });