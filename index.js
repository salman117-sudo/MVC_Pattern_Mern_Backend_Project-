const express = require('express')
const connectDB = require('./config/db')
const app = express()
const port = process.env.PORT || 3000
require('dotenv').config()
const productsRoutes = require('./routes/productRoutes')


app.use(express.json());


// connect to DB 
connectDB()

app.use('/api',productsRoutes)


app.get('/',(req,res) =>{
    res.send('Helllo world!!! ')

})


app.listen(port,() =>{
    console.log(`product app listening on port ${port}`);
    
})