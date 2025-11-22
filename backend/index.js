const express = require("express");
const cors = require("cors");
const pool = require("./model/db");
const todoRoute = require("./routes/todo.routes");



const app = express();
const PORT = process.env.PORT ||8080;

app.use(cors());
app.use(express.json());


app.use("/api",todoRoute);
   

 

app.listen(PORT, ()=>{  
pool.getConnection().then(() => {
  console.log("Database Connected");
});
console.log(`Server connected at ${PORT}`);
    
})



