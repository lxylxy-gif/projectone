const path = require('path');
const express = require('express');
const router = express.Router();

// 添加favicon路由
router.get('/favicon.ico', (req, res) => {
  res.sendFile(path.join(__dirname, '../public', 'favicon.ico'));
});

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

module.exports = router;
