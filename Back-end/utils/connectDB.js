const mongoose = require("mongoose");

let connectionPromise;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    const DB = process.env.DATABASE.replace(
      "<DB_PASSWORD>",
      encodeURIComponent(process.env.DATABASE_PASSWORD),
    );

    connectionPromise = mongoose.connect(DB).catch((err) => {
      connectionPromise = null;
      throw err;
    });
  }

  return connectionPromise;
};

module.exports = connectDB;
