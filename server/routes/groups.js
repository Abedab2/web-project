const express = require('express');
const groupsController = require('../controllers/groups');
const router = express.Router();

// The route chooses which controller function handles the request
router.get('/', groupsController.getGroups);
router.get('/open', groupsController.getOpenGroups);
router.get('/search', groupsController.filterGroups);
router.get('/:id', groupsController.getById);
router.post('/', groupsController.addGroup);
router.put('/:id', groupsController.updateGroup);
router.delete('/:id', groupsController.deleteGroup);

module.exports = router;
