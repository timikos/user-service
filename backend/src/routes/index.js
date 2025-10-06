const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.get('/users-redis', userController.getUsersRedis);
router.post('/users-redis/add', userController.addUserRedis);
router.delete('/users-redis/delete', userController.deleteAllUsersRedis);

router.get('/users', userController.getUsers);
router.post('/user/add', userController.addUser);
router.put('/user/update/:id', userController.updateUser);
router.delete('/user/delete/:id', userController.deleteUser);
router.delete('/users', userController.deleteAllUsers);

router.get('/list-mongo', userController.getListMongo);
router.post('/list-mongo/add', userController.addUrlMongo);
router.delete('/list-mongo/deleteAll', userController.deleteAllMongo);

module.exports = router;