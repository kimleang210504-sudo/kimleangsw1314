const express = require('express');
const app = express();
const port = 4000;
app.use(express.json());

const studentRoute= require("./ROUTES/studentRoute");

app.use("/student",studentRoute);
  



// Access root project
app.get("/",(req,res)=>{
    res.send("I am back...!")
});
// Startup Server NodeJS
app.listen(port,()=>{
    console.log(`Server is running with: http://localhost:${port}`);

});