import http from "http"

const server= http.createServer((req, res)=>{
    res.writeHead(200, "ContentType: type/text");
    res.end("Hello world");
})


server.listen(5000,()=>{
    console.log("this page is serving at port 5000");
})
