const fs = require('fs');
const tourController = require('./../controllers/tourController');
const express = require('express');
// const { getAllTours } = require('./../controllers/tourController'); // using this way you dont have to write tourController in each step of routing.

const tourRouter = express.Router();

// PARAM MIDDLEWARE ........
tourRouter.param('id', (req, res, next, val) => {
  console.log(`Tour id is: ${val}`);
  next();
});

tourRouter
  .route('/')
  .get(tourController.getAllTours)
  .post(tourController.createTour);
//this method is more effeicent to use then the above we comment out

tourRouter
  .route('/:id')
  .get(tourController.getTour)
  .patch(tourController.updateTour)
  .delete(tourController.deleteTour);

module.exports = tourRouter;
