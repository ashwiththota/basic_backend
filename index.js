require('dotenv').config()

const express = require('express');

const app = express() // app is library
const port = 4000 // port in the computer

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req,res) => {
    res.send("ashwiththota")
})

app.get('/harsha',(req,res)=>{
     res.send('<h1> Harsha is a good boy . BUt not disciplined boy . He is on track definetly he will change this year. </hl>')
})

app.get('/login', (req,res)=>{
    res.send('<h1>please login into library portal</h1>')

})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})