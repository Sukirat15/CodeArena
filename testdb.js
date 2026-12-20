const pool=require("./db");

async function testConnection(){
    try{
        const result=await pool.query("SELECT NOW()");
        console.log("PostGreSql coonection established successfully");
        console.log("Database time",result.rows[0].now);
    }
    catch(error){
        console.log("Database Connection failed",error.message);
    }
    finally{
        await pool.end();
    }
}
testConnection();
