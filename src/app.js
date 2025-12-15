
const express = require('express');
const path = require('path');
const morgan =require('morgan');

const session = require('express-session');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/authRoutes');

const authController = require('./controllers/authController');


const { postLogin } = require('./controllers/authController');

const app = express();

//configuracion
const port = process.env.port || 5000;
app.use(morgan('dev'))
//motor ejs
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
//rutas estaticas
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({ secret: 'secret', resave: false, saveUninitialized: false }));

//ruta login-to-menu
app.get('/menu', (req, res) => {
  res.render("menu");
});


//rutas inicio y registro de clientes
app.get('/', (req, res) => {
  res.render("login");
});
app.get('/register', (req, res) => {
  res.render('register');
});

app.use('/', authRoutes);

app.get('/buscar-productos', authController.buscarProductos);
app.post('/buscar-productos', authController.buscarProductos);


app.listen(port, function() {
  console.log('Server corriendo en puerto: ' + port);
});
