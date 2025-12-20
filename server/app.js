const express = require('express');

const httpStatus = require('http-status');

const cors = require('cors');

require('dotenv').config({ path: './.env' });

const errorHandler = require('errorhandler');

const jwt = require('jsonwebtoken');

const app = express();

const session = require('express-session');

app.use(
  cors({
    origin: '*',
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: process.env.ENV === 'production' ? true : false },
  })
);

/* Express Configuration. */
app.set('port', process.env.PORT || 3000);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* Primary App Routes. */
app.get('/', (_req, res) => {
  res.status(httpStatus.status.OK).json({
    data: {
      message: 'API endpoints for the passport-social-auth-boilerplate',
    },
  });
});

app.use('/v1/auth', require('./routes/v1/auth'));

// jwt
app.use((req, res, next) => {
  let token = req.headers['x-access-token'] || req.headers.authorization;
  if (token && token.startsWith('Bearer ')) {
    token = token.slice(7, token.length);
  }
  if (token) {
    jwt.verify(token, process.env.SECRET, (err, decoded) => {
      if (err) {
        res.status(403).json({
          success: false,
          message: 'Token is not valid',
        });
      } else {
        req.decoded = decoded;
        next();
      }
    });
  } else {
    res.status(403).json({
      error: 'Auth Token is not supplied',
    });
  }
});

app.use('/v1/user', require('./routes/v1/user'));

if (process.env.NODE_ENV !== 'production') {
  app.use(errorHandler());
}

// For testing database connection
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST,
  dialect: 'mysql',
});

// ? Test the connection
(async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
})();

app.use((err, _req, res, next) => {
  if (!err) {
    next();
    return;
  }

  res.status(err.statusCode || 500).json({ message: err.message || 'Something Went Wrong' });
});


app.listen(app.get('port'), () => {
  // eslint-disable-next-line no-console
  console.log(`listening on *:${app.get('port')} in ${app.get('env')} mode`);
});
