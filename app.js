var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
const mongoose = require('mongoose');

if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

var app = express();
app.use(cors())

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


// API routes
var indexRouter = require('./routes/index');

// APIs
var clientsRouterV1 = require('./routes/profile');
var usersRouter = require('./routes/identity/firebase-users');

app.use('/api/profiles', clientsRouterV1);
app.use('/api/users', usersRouter);

// render react app - public
publicDir = process.env.PUBLIC_DIR || "frontend/";

// add public app and admin files folder
app.use(express.static('./frontend/build'));
// serve the public app
app.get("/*", (req, res) => {
  // serve the public react app
  res.sendFile(path.resolve(__dirname, publicDir, "build", "index.html"));
});


// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// disable cache
app.disable('etag');

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

// call main method to connect to mongodb
main().catch(err => console.log(err));

// mongoose connect to db instance
async function main() {
  // await mongoose.connect('mongodb://127.0.0.1:27017/test');
  const username = process.env.MONGO_USERNAME;
  const password = process.env.MONGO_PASSWORD;
  const connectionString = `mongodb+srv://${username}:${password}@your-cluster-name.mongodb.net/your-db-name?retryWrites=true&w=majority`;

  await mongoose.connect(connectionString);
  mongoose.set('strictQuery', true);
}


module.exports = app;
