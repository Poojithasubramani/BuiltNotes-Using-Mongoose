import server from './app.js';
import dbConnect from './config/database.js';

//Server Config to Listen
const PORT = process.env.PORT;
if(!PORT){
    process.exit(1);
}

//DB Connection
dbConnect();

server.listen(PORT,()=>{
    console.log("API Running on localhost")
});


