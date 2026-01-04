const express = require('express')
//const app = express()

//const path = require('path');

const route = express.Router()
//configuration du moteur de vues (si tu utilises EJS, Pug, etc.)
//app.set('views', path.join(__dirname, './views/'));
//app.set('view engine', 'ejs');

//route pour la page d'accueil
route.get("/", (req, res) => {
  res.render('home.ejs');
});

module.exports = route;

