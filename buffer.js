const http = require("http");

let server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    res.setHeader("Content-Type", "text/html");
    res.end(`
      <form action="/message" method="POST">
        <label>Name:</label>
        <input type="text" name="username" />
        <button type="submit">Add</button>
      </form>
    `);
  } 
  else if (req.url === "/message" && req.method === "POST") {
    let dataChunks = [];

    req.on("data", (chunk) => {
      dataChunks.push(chunk);
    });

    req.on("end", () => {
      let parsedData = Buffer.concat(dataChunks).toString();
      console.log(parsedData);

      res.setHeader("Content-Type", "text/html");
      res.end("<h1>Form submitted successfully</h1>");
    });
  } 
  else {
    res.statusCode = 404;
    res.end("Page not found");
  }
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});