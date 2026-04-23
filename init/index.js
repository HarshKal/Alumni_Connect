// const mongoose = require('mongoose');
// const initData = require('./data');
// const User = require('../models/user');

// const MONGO_URL = 'mongodb://localhost:27017/alumni_connect';

// main()
//   .then(() => {
//     console.log('Connected to MongoDB');
// })
//   .catch((err) => {
//     console.error(err);
// });

// async function main() {
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async () => {
//     await User.deleteMany({});
//     await User.insertMany(initData);
//     console.log('Database initialized');
// };

// initDB();

const mongoose = require("mongoose");
const User = require("../models/user");
const sampleUsers = require("./data");

async function seedDB() {
  await mongoose.connect("mongodb://127.0.0.1:27017/alumni");

  await User.deleteMany({});
  await User.insertMany(sampleUsers);

  console.log("Users inserted");
  process.exit();
}

seedDB();