//把所有和User模型相关的路由都配置在这里
//增删改查，登陆注册，修改头像....
var express = require('express');
var ProductRouter = express.Router();
const ProductController = require("../../controllers/admin/ProductController")
const multer = require('multer')
//存储文件--图片 的地址【要静态源文件夹】,自动创建
// 确保multer配置正确
const upload = multer({
    dest: 'public/Productuploads/',
    fileFilter: (req, file, cb) => {
        // console.log('文件信息:', file); // 确认文件信息
        cb(null, true);
    }
});
ProductRouter.post('/product/add', async (req, res) => {
    console.log('请求到达/product/add路由');  // 添加这行
    try {
        //接收前端传过来的file文件
        upload.single('file')(req, res, async (err) => {
            console.log('Multer中间件执行状态:', err);  // 添加这行
            if (err) {
                return res.status(400).json({ error: err.message });
            }
            console.log('文件上传成功:', req.file);
            await ProductController.add(req, res);
        });
    } catch (err) {
        console.log('路由捕获错误:', err);  // 添加这行
        res.status(401).json({
            code: 401,
            message:"add上传失败",
        });
    }
});
ProductRouter.get('/product/list/:id', async (req, res) => {
    try {
        await ProductController.getlist(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"list上传失败",
        });
    }
});
ProductRouter.get('/product/list', async (req, res) => {
    try {
        await ProductController.getlist(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"获取产品列表失败",
        });
    }
});
ProductRouter.post('/product/list', upload.single("file"), async (req, res) => {
    console.log('请求到达/product/list路由', {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        file: req.file ? '文件已接收' : '无文件'
    });
    try {
        await ProductController.updatelist(req, res);
    } catch (err) {
        console.error('路由处理错误:', err);
        res.status(500).json({
            code: 500,
            message: "服务器内部错误",
            error: err.message
        });
    }
});
// ProductRouter.get('/Product/list/:id', async (req, res) => {
//     try {
//         await ProductController.getlist(req, res);
//     } catch (err) {
//         res.status(401).json({
//             code: 401,
//             message:"list上传失败",
//         });
//     }
// });
ProductRouter.delete('/product/list/:id', async (req, res) => {
    try {
        await ProductController.dellist(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"list上传失败",
        });
    }
});
// ProductRouter.put('/Product/publish', async (req, res) => {
//     try {
//         await ProductController.publish(req, res);
//     } catch (err) {
//         res.status(401).json({
//             code: 401,
//             message:"publish上传失败",
//         });
//     }
// });

module.exports = ProductRouter;
