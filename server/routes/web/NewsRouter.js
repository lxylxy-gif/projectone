//把所有和User模型相关的路由都配置在这里
//增删改查，登陆注册，修改头像....
var express = require('express');
var NewsRouter = express.Router();
const NewsController = require("../../controllers/web/NewsController")


NewsRouter.get('/news/list', async (req, res) => {
    try {
        await NewsController.getlist(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"list上传失败",
        });
    }
});

NewsRouter.get('/news/list/:id', async (req, res) => {
    try {
        await NewsController.getlist(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"list上传失败",
        });
    }
});

NewsRouter.get('/news/toplist', async (req, res) => {
    try {
        await NewsController.getToplist(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"list上传失败",
        });
    }
});


module.exports = NewsRouter;
