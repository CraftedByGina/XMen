//usually no imports needed for controllers
const path = require('node:path')

exports.getMainPage = (req,res) =>{
    //receives the request
    //process the login of request
    //sends our response back to client

    //Refactor to use the statusCode 

    res.sendFile(path.join(__dirname, "../public/index.html"));
}