import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";

// dotenv doesn't automatically find the `.env` file when the working
// directory isn't the `src` folder.  Specify the path explicitly relative
// to this module so the variable is always loaded.
dotenv.config({ path: new URL("./.env", import.meta.url).pathname });

// temporary debug statement; remove once the URI is confirmed
console.log("MONGO_URI is", process.env.MONGO_URI);

const PORT = process.env.PORT || 5001;
const app = express();

// Middleware to parse JSON bodies from incoming requests


app.use(cors( {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
} ));

app.use(express.json());
app.use(rateLimiter);

// app.use((req, res, next)=> {
//     console.log("we got a new request ");
//     next();
// });  

app.use("/api/notes", notesRoutes);
connectDB().then(() => {
    
  app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

});
