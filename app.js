const express = require('express');
const app = express();
const path = require('path');  
const usermodels = require('./models/user');
const user = require('./models/user');
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
  res.render('index');
});
app.get('/read', async (req, res) => {
  let users = await usermodels.find()
  res.render('read', { users });
});
app.get('/edit/:id', async (req, res) => {
  let user = await usermodels.findOne({ _id: req.params.id });
  res.render('edit', { user });
});
app.post('/update/:id', async (req, res) => {
  let { name, email, image } = req.body;
  let user = await usermodels.findOneAndUpdate({ _id: req.params.id },{image, name, email},{ new: true });
  res.redirect('/read');
});
app.get('/delete/:id', async (req, res) => {
  let user = await usermodels.findOneAndDelete({ _id: req.params.id });
  res.redirect('/read');
});

app.post('/create', async(req, res) => {
  let createduser = await usermodels.create({   
    name: req.body.name,
    email: req.body.email,
    image: req.body.image
});
  res.redirect('/read');
});

app.listen(3000, () => {
  console.log(`Server is running on http://localhost:3000`);
});
 