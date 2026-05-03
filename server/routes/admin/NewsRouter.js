//把所有和User模型相关的路由都配置在这里
//增删改查，登陆注册，修改头像....
var express = require('express');
var NewsRouter = express.Router();
const NewsController = require("../../controllers/admin/NewsController")
const multer = require('multer')
//存储文件--图片 的地址【要静态源文件夹】,自动创建
// 确保multer配置正确
const upload = multer({
    dest: 'public/newsuploads/',
    fileFilter: (req, file, cb) => {
        // console.log('文件信息:', file); // 确认文件信息
        cb(null, true);
    }
});
NewsRouter.post('/news/add', async (req, res) => {
    try {
        //接收前端传过来的file文件
        upload.single('file')(req, res, async (err) => {
            if (err) {
                return res.status(400).json({ error: err.message });
            }
            console.log('文件上传成功:', req.file);
            await NewsController.add(req, res);
        });
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"add上传失败",
        });
    }
});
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
NewsRouter.post('/news/list', upload.single("file"),async (req, res) => {
    try {
        await NewsController.updatelist(req, res);
    }catch (err) {
        res.status(401).json({
            code: 401,
            message:"list上传失败",
        });
    }
})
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
NewsRouter.delete('/news/list/:id', async (req, res) => {
    try {
        await NewsController.dellist(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"list上传失败",
        });
    }
});
NewsRouter.put('/news/publish', async (req, res) => {
    try {
        await NewsController.publish(req, res);
    } catch (err) {
        res.status(401).json({
            code: 401,
            message:"publish上传失败",
        });
    }
});

module.exports = NewsRouter;
