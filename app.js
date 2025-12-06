const fs = require('fs');
const express = require('express');
const morgan = require('morgan');

const tourRouter = require('./routes/tourRoutes');
const userRouter = require('./routes/userRoutes');
const app = express();

// --------   MIDDLEWARE   ----------------------------
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

app.use(express.json()); // simple middleware line to hold or store request data or info.
// middleware IS SOMTHING THAT CAN MODIFY THE INCOMING DATA.
// middleware is called middle ware cause it stands between request and response.

app.use(express.static(`${__dirname}/public`)); //a kind of middelware which is used for connecting html file to server basically so that we can get int on browser.127.0.0.1:3000/api/v1/tours/6

// Middleware code continue....
app.use((req, res, next) => {
  console.log('hello from middleware');
  next();
});

app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

// read tours from json file
// --------------   ROUTE HANDLERS    ------------------
// for tours
//  for users

// -------------   ROUTES OLD WAY   ------------

// PUT
// app.get('/api/v1/tours', getAllTours);
// PUT (for specific Tour)
// app.get('/api/v1/tours/:id', getTour);
//POST
// app.post('/api/v1/tours', createTour);

// PATCH
// app.patch('/api/v1/tours/:id', updateTour);

// DELETE
// app.delete('/api/v1/tours/:id', deleteTour);

// --------------    ROUTES    --------------
// tourRoutes
// userRoutes

app.use('/api/v1/tours', tourRouter);

app.use('/api/v1/users', userRouter);

// LISTEN OR START SERVER

// app module export.
module.exports = app; // done to run server.
