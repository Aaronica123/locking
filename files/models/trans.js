import {Client} from "pg";
const conn=new Client({
    database:"data_lock",
    port:5432,
    user:"postgres",
    host:"localhost",
    password:"Aaronica"
})
const conn_read=new Client({
    database:"data_lock",
    port:5432,
    user:"postgres",
    host:"localhost",
    password:"Aaronica"
})
var st=null;
var ts=null;
class transaction{
    async connect(){
        const cn=async()=>{
            if(st){
                console.log("existing connection")
                return st;
            }
            else{

            st=await conn.connect();
            ts=await conn_read.connect();
            console.log("connection created");
            return st;
            
            }
           
        } 
        
        const y=await cn();
        if(y){
            return y;
        }

    }
    async read(req,res){
           
        try{
            const d=await this.connect();
            if(d){

            
        
            //const x=await conn.query("begin transaction;","lock table data1 in exclusive mode;","select*from data1;")
             const f1=async()=>{
                await conn.query("begin transaction;");
                await conn.query("lock table data1 in share mode nowait;");
             const z=await conn.query("select*from data1;");
            //  await conn.query("commit;");
            return z;
        }
            // console.log("connected");
            const da=await f1();
            
            if(da){
                 return res.status(200).json({"message":'fetched',
                    "data":da.rows
                 })
            }
            else{
                 return res.status(404).json({"message":'not found'})
            }
           
            
         }
        
         }
        catch(error){
            console.log(error.message);
            res.status(500).json({"message":"failed connect"});
        }
    }
    async write(req,res){
        try{
            const d=await this.connect();
            // console.log(d);
            if(d){
            const f=async()=>{
                await conn_read.query("begin transaction;");
                await conn_read.query("lock table data1 in exclusive mode nowait;")
                await conn_read.query("update data1 set data_name='start' where data_id=4;");
                const d=await conn_read.query("select*from data1;");
                // await conn.query("commit;");
                return d;
            }
            const s=await f();
            if(s){
                return res.status(201).json({"message":"fetched", "da":s.rows})
            }
            return s;
        }
        }catch(error){
            console.log(error.message);
        }
    }
}
export default transaction;
