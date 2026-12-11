const express = require('express');
const session = require('express-session');
const router = require('./routes');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static('public'))
app.use(express.urlencoded({extended: true}))
app.use(session({
  secret: 'kang-pukul-rahasia',
  resave: false,
  saveUninitialized: false
}))

app.use((req, res, next) => {
  res.locals.user = req.session.user
  res.locals.message = req.query.message
  res.locals.errors = req.query.errors
  next()
})

app.use(router)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
