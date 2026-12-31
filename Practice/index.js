import express from 'express';

const app = express();

app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

app.get('/profile', (req, res)=>{
  console.log(req.body);
  res.send("Hello World!");
});

app.post('/profile', (req, res, next) => {
  console.log(req.body);
});

app.listen(3000, ()=>{
  console.log("serving at the link http://localhost:3000");
});




