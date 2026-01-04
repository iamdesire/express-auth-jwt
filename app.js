const express = require('express')
const app = express()
//accède à la variable d'environnement
require('dotenv').config();
const port = process.env.PORT;

const path = require('path');
// Définir le dossier des fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

//configuration du moteur de vues (si tu utilises EJS, Pug, etc.)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');



//import des routes 
const route = require("./routes/router.js");

//import la database
const connection = require('./modeles/connectdb.js');


connection.query('SELECT 1 + 1 AS solution', (err, rows, fields) => {
  if (err) throw err

  console.log('The solution is: ', rows[0].solution)
})

connection.end()

app.use("/", route);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
