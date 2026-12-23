const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()

require('./config/db')

app.use(cors())

app.use(express.json())

app.use('/orders', require('./routes/orderRoutes'));


app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`)
})

app.get('/', (req, res) => {
    res.status(200).send(`<h1>Server Started and Waiting For the Client Request`)
})