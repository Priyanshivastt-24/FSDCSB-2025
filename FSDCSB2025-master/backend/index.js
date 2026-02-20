const http = require('http');
const PORT = 4004;
const apidata = require('./apiCalling');
const {dataWrite,dataRead,deleteFile,readFileAsync} = require('./usefsmodule');
const server = http.createServer(async(req, res) => {

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.setHeader('Access-Control-Allow-Credentials', 'true');

    if (req.url == "/msg" && req.method == "GET") {

        res.setHeader('Content-Type', 'text/html');
        res.end("<h2>Greetings of the day</h2>");

    } 
    else if (req.url == "/localdata" && req.method == "GET") {

        res.setHeader('Content-Type', 'application/json');

        const jsondata = {
            name: "Amit Kumar",
            branch: "cs",
            college: "abes"
        };

        res.end(JSON.stringify(jsondata));
    } 
    else if (req.url === "/data" && req.method === "GET") {

        res.setHeader('Content-Type', 'application/json');

        const jsondata = await apidata();

       
        res.end(JSON.stringify({
            msg: jsondata
        }));
    } 

    else if (req.url === "/datawrite" && req.method === "GET") {

        res.setHeader('Content-Type', 'application/json');

        const jsondata = dataWrite();

       
        res.end(JSON.stringify({
            msg: jsondata
        }));
    } 

    else if (req.url === "/dataread" && req.method === "GET") {

        res.setHeader('Content-Type', 'application/json');

        const jsondata = dataRead();

        
        res.end(JSON.stringify({
            msg: jsondata
        }));
    }
     else if (req.url === "/deleteFile" && req.method === "GET") {

        res.setHeader('Content-Type', 'application/json');

        const jsondata = deleteFile();

        
        res.end(JSON.stringify({
            msg: jsondata
        }));
    } 
    else if (req.url === "/datareadasync" && req.method === "GET") {

        res.setHeader('Content-Type', 'application/json');

        const jsondata = await readFileAsync();
        
        res.end(JSON.stringify({
            msg: jsondata
        }));
    }

    else if (req.url === "/register" && req.method === "POST") {
        let arr = [];
        let body = "";
        req.on('data', (chunk) => {
            body += chunk;
        });
        
        req.on('end', () => {
           const {name, email, password} = JSON.parse(body);
           console.log(name+email+password);
            res.setHeader('Content-Type', 'application/json');

        
        
        res.end(JSON.stringify({ msg:"student registered successfully"}));
       
        });
    }
    else {

        res.setHeader('Content-Type', 'text/html');
        res.end("<h2 style='color:red'>Welcome to node server</h2>");
    }

});

server.listen(PORT, () => {
    console.log("Server is listening on " + PORT);
});