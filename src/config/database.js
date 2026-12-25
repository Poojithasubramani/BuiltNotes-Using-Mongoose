import mongoose from "mongoose";

//Database Connection
async function dbConnect() {
    try{

        //import connection string from env file
        const connectionURL = process.env.DB_CONNECTED_URL;
        if(!connectionURL) return process.exit(1);

        //connection
        const connection = await mongoose.connect(connectionURL);
        if(connection.ConnectionStates.connected===1){
           return  console.log("DataBase Connected Successfully")
        }
        console.log("DB Disconnected");
    }
    catch(error){
        console.log(error);
    }
}
export default dbConnect;