const { Router } = require('express');
const moviesController = require('./controllers/moviesController');
const ratingsController = require('./controllers/ratingsController');

const router = Router();

router.get('/movies', moviesController.list);
router.post('/ratings', ratingsController.create);
router.get('/recommendations', ratingsController.recommend);
router.delete('/ratings', ratingsController.clear);

module.exports = router;
