import http from "http";

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const requestListener: http.RequestListener = (req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from server.ts\n");
};

const server = http.createServer(requestListener);

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});

//some commit message added 
console.log("Server is running...");
