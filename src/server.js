import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./common/config/db.js";
import errorHandler from "./common/middleware/errorHandler.js";

dotenv.config({
  path: "./.env"
});

const PORT = process.env.PORT || 8000;
const NODE_MODE = process.env.NODE_MODE || "development";

connectDB().then().catch((error)=>{console.log(`Connection failed ${error}`)});

app.use(errorHandler)


app.listen(PORT,()=>{
    console.log(`Server is listening on ${PORT} and mode is ${NODE_MODE}.`)
})