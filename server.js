const dotenv = require("dotenv");
dotenv.config();
const express = require('express');
const methodOverride = require("method-override");
const morgan = require('morgan');
const mongoose = require("mongoose");
const PORT = 3000;
const app = express(); 
const path = require("path");
//DB Connection
mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});
const Fruit = require("./models/fruit.js");
app.use(express.urlencoded({ extended: false }));
//Middleware
app.use(methodOverride("_method"));
app.use(morgan('dev'));
 app.use(express.static(path.join(__dirname, "public")));

//Routes


app.get('/', (req, res) => {
    res.render('index.ejs');
});


app.get("/fruits",async (req, res) => {
  const allFruits = await Fruit.find();
  
  res.render('fruits/index.ejs', {fruits:  allFruits});
});

app.get("/fruits/new", (req, res) => {
  res.render('fruits/new.ejs')
});

app.get("/fruits/:fruitId", async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId);
  res.render("fruits/show.ejs", { fruit: foundFruit });
});


app.post("/fruits", async (req, res) => {
  if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }
  await Fruit.create(req.body);
  res.redirect("/fruits");
});
app.delete("/fruits/:fruitId", async (req, res) => {
  await Fruit.findByIdAndDelete(req.params.fruitId);
  res.redirect("/fruits");
});
// GET localhost:3000/fruits/:fruitId/edit
app.get("/fruits/:fruitId/edit", async (req, res) => {
  const foundFruit = await Fruit.findById(req.params.fruitId);
  console.log(foundFruit);
  res.render("fruits/edit.ejs", {
    fruit: foundFruit,
  });
});
app.put('/fruits/:fruitId', async (req, res)=>{
   if (req.body.isReadyToEat === "on") {
    req.body.isReadyToEat = true;
  } else {
    req.body.isReadyToEat = false;
  }
  await Fruit.findByIdAndUpdate(req.params.fruitId, req.body);
   res.redirect(`/fruits/${req.params.fruitId}`);
})


app.listen(PORT, () => {
  console.log('Listening on port 3000');
});