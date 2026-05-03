//把所有和User模型相关的路由都配置在这里
//增删改查，登陆注册，修改头像....
var express = require('express');
var UserRouter = express.Router();
const UserController = require("../../controllers/admin/UserController")
const multer  = require('multer')
//存储文件--头像 的地址【要静态源文件夹】,自动创建
// 确保multer配置正确
const upload = multer({
  dest: 'public/avataruploads/',
  fileFilter: (req, file, cb) => {
    console.log('接收到的文件:', file);
    cb(null, true);
  }
});


//登录页面时
// 客户端应用发送一个 POST 请求到 /user/login 路径时，这个路由会捕获到该请求
//正常发送的路径是localhost:3000/user/login，但是在反向代理中，用/admin代理了localhost:3000
//然后对请求进行处理
//处理完成后，在自动通过res返回给客户端
//通过login返回前台一些用户的信息
UserRouter.post('/user/login', async (req, res) => {
    try {
        // 打印接收到的数据
        // console.log("收到登录请求，数据为:", req.body);
        // 调用控制器方法.login
        await UserController.login(req, res);
    } catch (error) {
        // console.error("路由处理错误:", error);
        res.status(500).json({
            code: "500",
            error: "服务器内部错误"
        });
    }
});
//home页面时,发送信息
UserRouter.get('/user/home', async (req, res) => {
    try {
        // 确保验证逻辑正确
        if(!req.headers.authorization || !req.headers.authorization.startsWith("Bearer ")) {
            return res.status(401).json({ code: '401', message: '无效的token格式' });
        }
        
        // 返回有效数据
        res.json({
            code: '200',
            data: { /* 有效数据 */ }
        });
    } catch (error) {
        res.status(401).json({ 
            code: '401', 
            message: '认证失败: ' + error.message 
        });
    }
});
//center-upload页面
//接收center发送过来的数据，文件特殊[multer方法就这么规定的]，而且后端要用的是源文件
// 确保路由路径与前端请求一致
// 当前配置的路由路径
UserRouter.post('/user/upload', upload.single('file'),async (req, res) => {
    // 调用控制器方法
        await UserController.upload(req, res);
})
//adduser页面
UserRouter.post('/user/adduser',upload.single('file'), async (req, res) => {
    await UserController.adduser(req, res);
})
//userlist页面---实现用户列表的增删改查
UserRouter.get('/user/getlist', async (req, res) => {
  try {
    await UserController.getlist(req, res);
  } catch (err) {
    res.status(401).json({
      code: 401,
      message: err.message || 'Unauthorized',
      data: null
    });
  }
});
//userlist页面---删除用户
UserRouter.delete('/user/dellist/:id', async (req, res) => {
    try {
    await UserController.dellist(req, res);
    } catch (err) {
        res.status(401).json({
        code: 401,
        message: err.message,
        data: null
        });
    }
})
//根据id来获取密码
UserRouter.get('/user/getlist/:id', async (req, res) => {
    try {
      await UserController.getlist(req, res);
    } catch (err) {
      res.status(401).json({
        code: 401,
        message: err.message || 'Unauthorized',
        data: null
      });
    }
  });
//更新后端的信息
UserRouter.put('/user/getlist/:id', async (req, res) => {
    try {
      await UserController.putlist(req, res);
    } catch (err) {
      res.status(401).json({
        code: 401,
        message: err.message || 'Unauthorized',
        data: null
      });
    }
  });
module.exports = UserRouter;
