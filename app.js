const mogoose = require('mongoose');

mongoose.connect("YOUR_MONGODB_CONNECTION_STRING")
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});
