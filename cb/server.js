const app = require('./src/app')
const connectDB = require('./src/db/db');
const postModel = require('./src/models/post_model');

connectDB()



app.listen(5000 , () => {
    console.log("Server running on port 5000")
})


