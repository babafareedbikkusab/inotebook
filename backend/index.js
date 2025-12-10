const connectToMongo = require('./db');
const express = require('express')
var cors = require('cors')
connectToMongo();
const port = 5000
const app = express()
 
app.use(cors())
app.use(express.json())

app.use('/api/auth', require('./routes/auth.js'))
app.use('/api/notes', require('./routes/notes.js'))

app.listen(port, () => {
  console.log(`I-Notebook app listening on port ${port}`)
})
