import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

dotenv.config({
  path: "./.env",
});

const startSever = async () => {
  try {
    await connectDB();

    app.on("error ", (error) => {
      console.log("error ", error);
      throw error;
    });

    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is running on PORT ${process.env.PORT}`);
    });
  } catch (error) {
    console.log("DB connection failed", error);
  }
};

startSever();
