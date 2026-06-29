import tr from "../../models/tr.js";
const cl=new tr();


async function create_tr(req,res){
    try{
        await tr.create_trans(req,res);
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({"message":"failed to connect"});
    }
}
export async function read_tr(req,res){
    try{
        await cl.read_trans(req,res);
    }
    catch(error){
        console.log(error.message);
        return res.status(500).json({"message":"failed server"});
    }
}
export default create_tr;