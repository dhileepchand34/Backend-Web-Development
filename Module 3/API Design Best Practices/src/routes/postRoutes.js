const router = require('express').Router();
const c = require('../controllers/postController');
router.get('/posts', c.listPosts);
router.get('/posts/:id', c.getPost);
router.post('/posts', c.createPost);
router.post('/posts/:id/likes', c.likePost);
module.exports = router;
