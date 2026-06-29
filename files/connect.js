import {Client} from "pg";

export const cn=new Client({
    user:"postgres",
    host:"localhost",
    database:"data_lock",
    password:"Aaronica",
    port:5432
})
async function conn(){
    try{

   
    const db=await cn.connect();
    
    console.log("connection done")
    return db;
     }
    catch(error){
        console.log(error.message);
    }
}
export default conn;
