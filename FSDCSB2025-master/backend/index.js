const http = require('http');
const PORT = 4004;
const apidata = require('./apiCalling');
const dataWrite = require('./usefsmodule');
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

        // ✅ FIXED LINE
        res.end(JSON.stringify({
            msg: jsondata
        }));
    } 

    else if (req.url === "/datawrite" && req.method === "GET") {

        res.setHeader('Content-Type', 'application/json');

        const jsondata = dataWrite();

        // ✅ FIXED LINE
        res.end(JSON.stringify({
            msg: jsondata
        }));
    } 
    else {

        res.setHeader('Content-Type', 'text/html');
        res.end("<h2 style='color:red'>Welcome to node server</h2>");
    }

});

server.listen(PORT, () => {
    console.log("Server is listening on " + PORT);
});