//把所有和User模型相关的路由都配置在这里
//增删改查，登陆注册，修改头像....
var express = require('express');
var ProductRouter = express.Router();
const ProductController = require("../../controllers/web/ProductController")


ProductRouter.get('/product/list', async (req, res) => {
    try {
        await ProductController.getlist(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"list上传失败",
        });
    }
});



module.exports = ProductRouter;
