const fs = require('fs');
const fsi = require('fs').promises;

function dataWrite(){
    let statusmsg="";
    try{
    fs.writeFileSync("studentdata.txt","Welcome to FS module in NODE");
    console.log("Data written successfully!!!");
    statusmsg="Data written successfully";
    }catch(e){
        console.log(e);
        statusmsg= "Error is like this: " + e;
    }
    return statusmsg;
}
module.exports=dataWrite;