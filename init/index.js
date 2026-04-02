const mongoose = require('mongoose');
const initData = require('./data');
const User = require('../models/user');

const MONGO_URL = 'mongodb://localhost:27017/alumni_connect';

main()
  .then(() => {
    console.log('Connected to MongoDB');
})
  .catch((err) => {
    console.error(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await User.deleteMany({});
    await User.insertMany(initData);
    console.log('Database initialized');
};

initDB();