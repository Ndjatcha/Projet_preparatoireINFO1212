const express = require('express');
const path = require('path');
var session = require('express-session');
var app = express();
var bodyParser = require("body-parser");
var https = require('https');
var fs = require('fs');

// === CONFIGURATION ===
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(bodyParser.urlencoded({ extended: true })); 
app.use(session({
  secret: "propre123",
  resave: false,
  saveUninitialized: true,
  cookie: { 
    path: '/', 
    httpOnly: true, 
    maxAge: 3600000 // 1h
  }
}));

// === STATIC ===
app.use(express.static(path.join(__dirname, 'static')));

// === GLOBALES ===
let incidents = [];
let baseDonnes= [];

// === MIDDLEWARE pour injecter le nom sur toutes les pages ===
app.use((req, res, next) => {
  res.locals.nom = req.session.username || ''; // variable accessible dans tous les EJS
  next();
});

// === ROUTES ===

// Page d'accueil
app.get('/', (req, res) => {
  const date = new Date().toLocaleDateString('fr-FR');
  res.render('index', { dateActuelle: date, incidents: incidents });
});

// Page d’incidents
app.get('/inc', (req, res) => {
  res.render('inc', { message: '' });
});

// Page d’identification
app.get('/iden', (req, res) => {
  res.render('iden', { message: '', nom: req.session.username || '' });
});

// Traitement du login
app.post('/login', (req, res) => {
  const username = req.body.fname;
  const password = req.body.fmot;
  const jour = new Date().toLocaleDateString('fr-FR');

  if (password === baseDonnes.username) {
    // On lie le nom à la session
    req.session.username = username;

    res.render('index', {
      nom: username,
      dateActuelle: jour,
      incidents: incidents
    });
  } else {
    res.render('iden', {
      message: 'Mot de passe incorrect',
      nom: username
    });
  }
});

// Traitement du connect
app.post('/connect', (req, res) => {
  const username = req.body.fuser1;
  const password = req.body.fmotpasse;
  const jour = new Date().toLocaleDateString('fr-FR');


  if (username in baseDonnes ) {
     res.render('iden', {
      message: 'Nom utilisateur deja utilise',
      nom: username
    });
  } else {
     // On lie le nom à la session
    req.session.username = username;
    baseDonnes.push({
    username: password
  });
    res.render('index', {
      nom: username,
      dateActuelle: jour,
      incidents: incidents
    });
  }
});
// Ajout d’un incident
app.post('/description', (req, res) => {
  const titre = req.body.title || '';
  const descript = req.body.description || '';
  const adres = req.body.address || '';
  const date = new Date().toLocaleDateString('fr-FR');

  incidents.push({
    titre: titre,
    description: descript,
    adresse: adres,
    rapporteur: req.session.username || 'Anonyme',
    date: date
  });

  res.render('index', {
    dateActuelle: date,
    incidents: incidents,
    nom: req.session.username
  });
});

app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/iden');
});

// === LANCEMENT DU SERVEUR HTTPS ===
https.createServer({
  key: fs.readFileSync('./key.pem'),
  cert: fs.readFileSync('./cert.pem'),
  passphrase: 'ingi'
}, app).listen(8080, () => {
  console.log("Serveur lancé sur https://localhost:8080");
});




