const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');


router.get('/users-redis', userController.getUsersRedis);
router.post('/users-redis/add', userController.addUserRedis);
router.delete('/users-redis/delete', userController.deleteAllUsersRedis);

router.get('/getUsers', userController.getUsers);
router.post('/addUser', userController.addUser);
router.post('/deleteAllUsers', userController.deleteAllUsers);

router.put('/updateUser/:id', userController.updateUser);
router.delete('/deleteUser/:id', userController.deleteUser);

module.exports = router;