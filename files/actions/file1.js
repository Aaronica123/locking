import transaction from "../models/trans.js";
const cl=new transaction();
async function read(req,res){
    try{
        cl.read(req,res);
    }
    catch(error){
        console.log(error.message);
        return res.status(500).json({"message":"Server error"})
    }
}

export async function write(req,res){
    try{
        cl.write(req,res);
    }
    catch(error){
        console.log(error.message);
    }
}

export default read;