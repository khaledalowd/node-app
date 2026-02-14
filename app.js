/**
 * http://localhost:3000
 * http://127.0.0.1:3000
 * - /about -routes
 * - /contact
 *
 * 1xx - info
 * 2xx - ok
 * 3xx - redirect
 * 4xx - client error 
 * 5xx - server error
 * i am the client i make a request 
 * if request is / then server response as 200 "ok" and display welcome to home page
 * response can also be html code 
 */

const http = require('http'); // import the http module


const server = http.createServer((Request,Response)=>{
if(Request.url==='/'){
    Response.writeHead(200,{'Content-Type':'text/plain'}); 
    Response.end('Welcome to home page !');
}
else if(Request.url==='/about'){
    Response.writeHead(200,{'Content-Type':'text/plain'}); 
    Response.end('Welcome to about page !');
}
else{
     Response.writeHead(400,{'Content-Type':'text/plain'}); 
    Response.end('page not found !');
}
});


const port = 3000; // Define the port number
server.listen(port, ()=>{
    console.log(`server running on http://localhost:${port}ّّ`);
})
