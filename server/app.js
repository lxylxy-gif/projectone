// 在文件开头添加数据库配置
require('./config/db.config')

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
const UserRouter = require('./routes/admin/UserRouter');
const NewsRouter = require('./routes/admin/NewsRouter');
const webNewsRouter = require('./routes/web/NewsRouter');
const ProductRouter = require('./routes/web/ProductRouter');
const webProductRouter = require('./routes/admin/ProductRouter');
// 然后添加认证中间件
const { unless } = require('express-unless');
const authenticate = require('./middleware/authenticate');
const authMiddleware = authenticate;


var app = express();
app.listen(3000, () => {
  console.log('Listening on port 3000');
});

// view engine setup

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
// 新增专门针对newsuploads的静态资源路由
app.use('/newsuploads', express.static(path.join(__dirname, 'public/newsuploads')));


//不需要web进行token校验，只是请求数据，所以放在这里
app.use('/webapi',webNewsRouter)
app.use('/webapi',webProductRouter)
// 添加请求日志中间件
app.use((req, res, next) => {
  console.log('请求日志---收到请求:', {
      method: req.method,
      url: req.url,
      body: req.body,
      time: new Date().toISOString()
  });
  next();
});

// 添加响应处理中间件(CORS配置)
app.use((req, res, next) => {
  // 设置响应头
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  // 允许暴露的响应头
  res.header('Access-Control-Expose-Headers', 'Authorization');
  if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
  }
  next();
});

// 添加favicon中间件
app.get('/favicon.ico', (req, res) => {
  res.status(204).end(); // 返回空响应
});

// 注册首页路由
app.use('/', indexRouter);
// 检查构建日志：
// 查看构建过程中是否有关于复制views文件夹的警告或错误信息
app.set('views', path.join(__dirname, 'views'));



// 先添加认证中间件（排除登录路径）
authMiddleware.unless = unless;
app.use(authMiddleware.unless({ path: ['/adminapi/user/login'] }));



//进行接口的注册!!!
//一定要放在404之前// 路由注册（确保在错误处理之前）
app.use('/adminapi',UserRouter);
app.use('/adminapi',NewsRouter);
app.use('/adminapi', ProductRouter);

// // 然后添加认证中间件
// app.use(authenticate);


// 添加错误处理中间件
app.use((err, req, res, next) => {
  console.error('错误详情:', {
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method,
    error: err.stack || err.message,
    requestBody: req.body
  });
  console.error('请求信息:', {
    method: req.method,
    url: req.url,
    headers: req.headers,
    body: req.body,
    user: req.user
  });
  
  res.status(500).json({
    code: "500",
    message: "服务器内部错误",
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    requestId: req.id
  });
});

// 404 处理中间件
app.use((req, res) => {
  console.log('404 Not Found:', req.url);
  res.status(404).json({
      code: '404',
      error: '接口不存在'
  });
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

//检查是否有未捕获的异常导致服务器崩溃
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});


//分为两类接口,一类是/adminapi/***(后台系统用的接口) ,一类是/webapi/***(企业官网的接口)
//定义这两个接口的作用是为了方便，后面在反向代理中更好的进行拦截

app.get('/test', (req, res) => {
  res.json({ status: 'ok' });
});


module.exports = app;


