const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });

process.on("uncaughtException", (err) => {
  console.log("UNCAUGHT EXCEPTION! 💥 Shutting down...");
  // console.log(err.name, err.message);
  // console.error(err.stack);
  process.exit(1);
});

const mongoose = require("mongoose");
const app = require("./app");

const BD = process.env.DATABASE.replace(
  "<DB_PASSWORD>",
  process.env.DATABASE_PASSWORD,
);

let server;

mongoose
  .connect(BD)
  .then(() => {
    //start server
    const port = process.env.PORT || 3000;

    server = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    // console.error("Database connection failed:", err.message);
    process.exit(1);
  });

process.on("unhandledRejection", (err) => {
  // console.log(err.name);
  // console.log(err.message);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
});
