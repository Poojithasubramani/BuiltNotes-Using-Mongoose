//Response Message

export const sendStatusMessage=(res,status,message,data)=>{
    if(!status || !message){
        throw new Error("Please provide status and message");
    }
    if(data){
        return res.status(status).json({
            message:message,
            data:data
        });

    }
    return res.status(status).json(message);

};