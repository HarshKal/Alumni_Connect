const express = require('express');
const app = express();
const mongoose = require('mongoose');
const User = require('./models/user');
const path = require('path');
const session = require("express-session");

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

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

app.use(session({
  secret: "mysecretkey",
  resave: false,
  saveUninitialized: true,
}));

const userRoutes = require("./routes/user");
app.use("/", userRoutes);


// app.get('/', (req, res) => {
//     res.send('Hello, World!');
// });

// app.get('/users', async (req, res) => {
//     const allUsers= await User.find({});
//     res.render("includes/index.ejs", {allUsers});
// });    

// app.get('/testUser', async (req, res) => {
//     let sampleUser = new User({
//         username: 'testuser',
//         email: 'testuser@example.com',
//         password: 'password123',
//     });

//     await sampleUser.save();
//     console.log('Sample user created');
//     res.send('Successfully created a test user');

// });

app.listen(8080, () => {
    console.log('Server is running on port 8080');
});
