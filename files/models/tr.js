import {Client} from "pg";
const cl=new Client({
    database:"tr",
    password:"Aaronica",
    port:5432,
    user:"postgres",
    host:"localhost"
})
const cl1=new Client({
    database:"tr",
    password:"Aaronica",
    port:5432,
    user:"postgres",
    host:"localhost"
})
var c=null;
var t=null;
class tr{
    async connect1(){
        if(!c){
            c=await cl.connect();
            console.log("connection created")
            return c;
        }else{
            console.log('connection exists')
            return c;
        }
    }
    static async create_trans(req,res){
        try{
            const{data_id,data_amount}=req.body;
             if(!t){
            t=await cl1.connect();
            console.log("connection created")
            
             }        
            await cl1.query("begin transaction;");
            const pd=await cl1.query("select*from pg_backend_pid();")
            console.log(pd);
            const y=await cl1.query("lock table data_table in exclusive mode nowait;");
            if(y){
                console.log(y);
            }
            await cl1.query(`insert into data_table values(${data_id},${data_amount})`);
            //await cl1.query('commit;');

            res.status(201).json({"message":"item created"});
        
        

        }catch(error){
            await cl1.query("rollback;");
            console.log(error.message);
            return res.status(500).json({"message":"Failed"});
        }
    }
    async read_trans(req,res){
        try{
           
            if(!c){
            c=await cl.connect();
            console.log("connection created")
            
             }      
            await cl.query("begin transaction;");
            const pd=await cl.query("select*from pg_backend_pid();")
            console.log(pd);
           const p= await cl.query("lock table data_table in share mode nowait;");
           if(p){
            console.log(p);
           }
            const z=await cl.query("select*from data_table;");
            await cl.query("commit;")
            // await cl.end();
            return res.status(201).json({"message":"fetched","data":z.rows})
            
            
        }
        catch(error){
            console.log(error.message);
            await cl.query("rollback;")
            return res.status(500).json({"message":"failed to create"});
        }
    }
}
export default tr;