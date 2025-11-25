import dotenv from "dotenv";
dotenv.config();
import { dbConnection } from "./config/db.config.js";
import { app } from "./app.js";
const PORT = process.env.PORT || 8000;
const uri = process.env.MONGODB_URI;

(async () => {
  try {
    const mongoDbConnection = await dbConnection(uri);
    console.log(
      `MongoDB Connection Successful DB Name: ${mongoDbConnection.connection.name}`
    );
    app.listen(PORT, () => {
      console.log(`Server is running at port: ${PORT}`);
    });
  } catch (error) {
    console.log("i got printed");
    
    console.log("Error : ",error.message);
    
  }
})();

// error kahan sy throw ho rahi ha agr custom handler na ho tab 