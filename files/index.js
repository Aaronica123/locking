import app from "./app.js";

async function start(){
    try{
        app.listen(3001);
        
        console.log("listening");
    }
    catch(error){
        console.log(error.message)
    }
}
start();