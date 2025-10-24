import bodyParser from 'body-parser';
import MongoStore from 'connect-mongo';
import dotenv from 'dotenv';
import express from 'express';
import session from 'express-session';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

// Connect to MongoDB
connectDB();

const mongodbURL = process.env.MONGO_URI 


const app = express();
const PORT = process.env.PORT;
// Middleware to parse JSON bodies
app.use(bodyParser.json());



// ✅ Handle invalid JSON errors globally
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: "Missing data, empty data cannot be added" });
  }
  next();
});



app.use(
  session({
    secret: "mysecretkey",  
    store: MongoStore.create({ mongoUrl: mongodbURL }),
    resave: false,                   // don't save session if unmodified
    saveUninitialized: false,        // don't create session until something is stored
    cookie: {
      maxAge: 1000 * 60 * 60,        // 1 hour
      secure: false,                 // set true if using HTTPS
      httpOnly: true,                // prevents client-side JS access to cookie
    },
  })
);



  // routes
  app.use('/api/v1/users', userRoutes);

  app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

