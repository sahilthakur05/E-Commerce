// start server here
require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db') 



connectDB()
app.listen(3500,()=>{
    console.log('server is running in port 3500');
    
})