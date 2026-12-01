// console.log("hello server!");
// import fs from 'fs';

// creating a simple web server using node js -->

import http from "http";
 
const server = http.createServer((req, res) => {
    console.log("request -->",req.url);

    const pathname = req.url;

    if(pathname == "/" || pathname == "/home"){
        res.end("welcome to shop");
        
    }else if(pathname == "/clothes"){
        res.end("ye lo kapry...")
    }else if(pathname == "/shoes"){
        res.end("ye lo jooty...")
    }else{
        res.writeHead(404,{
            "Content-type":"text/html"
        })
        res.end('<h1>page not found</h1>')
    }

    
});

server.listen(6500, "127.0.0.1", () => {
  console.log("server is listen on port number 6500");
});



// fs.readFile("./extra.txt", "utf-8", (err, data) => {
//     if(data){
//         console.log(data);

//     }
// })

// console.log(fs.readFileSync("./file.txt", "utf-8"));

// let writeTextInFile = "lorem ipsum dolar!"

// fs.writeFileSync("./extra.txt", writeTextInFile)
