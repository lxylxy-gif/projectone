//引入JWT
const UserService = require("../../services/admin/UserService");  // 添加这行
const JWT = require("../../util/JWT");
const UserController = {
    
    //login方法
    login: async (req, res) => {
        console.log('【调试】请求到达login方法，请求路径:', req.originalUrl);
        //接收到的是前端发过来的信息--->表单提交的用户名和密码
        //接收到的是后端发过来的信息--->数据库中的数据
        //在UserService中进行数据库的具体的查询工作
        //在这里进行前台数据的验证和处理

        try {
            // console.log("【Controller】收到的登录数据，请求体:", req.body);
            const { username, password } = req.body;

            // 验证输入
            if (!username || !password) {
                // console.log("【Controller】参数验证失败:用户名或密码为空");
                return res.status(400).json({
                    code: "400",
                    error: "用户名和密码不能为空"
                });
            }

            // 调用 Service 层查询用户
            // console.log("【Controller】开始调用 Service 层，从数据库中拿数据");
            const result = await UserService.login(username, password);
            // console.log("【Controller】Service 层返回结果:", result);
            /// 处理查询结果出错
            if (result.length === 0) {
                return res.json({
                    code: "401",
                    error: "用户名或密码错误"
                });
            }

            //JWT拿到前端的数据，生成token
            // 确保token生成正确
            const token = JWT.generate({ _id: result[0]._id, username: result[0].username }, "7d");
            console.log('生成的Token:', token); // 添加调试日志
            // 同时设置header和返回token
            res.header("Authorization", token);
            return res.status(200).json({
                code: "200",
                message: "登录成功",
                // token: token, // 确保这个字段存在且不为空
                data: {
                    username: result[0].username,
                    role: result[0].role,
                    //gender刚开始没有的，所以要判断一下，用户填了就是填写的值，没填就是0保密
                    gender: result[0].gender ? result[0].gender : 0,
                    avatar: result[0].avatar,
                    introduction: result[0].introduction,
                    // ActionType:"ok",
                    token: token,
                }
            });
        } catch (error) {
            // console.error("登录过程中发生错误:", error);
            return res.status(500).json({
                code: "500",
                error: "服务器内部错误"
            });
        }

    },
    //upload方法
    upload: async (req, res) => {
        // 在控制器开头添加调试信息
        // console.log('接收到的文件:', req.file);
        // console.log('请求体内容:', req.body);
        try {
            // 应该在方法开头添加req.file检查
            // 在upload方法开头添加严格检查

            //如果不需要调用UserService.upload方法 await UserService.upload(req,res)是用不到数据库了
            //此时不设置multer拿不到前端传过来的文件数据（console.log(req.body)）
            // console.log("收到上传请求，文件数据为:", req.file);
            // console.log("收到上传请求，请求体为:", req.body);
            const { username, gender, introduction } = req.body;
            //注意到前端传过来的数据是字符串，所以需要转成number类型
            const genderNum = Number(gender); // 确保转换的是gender值而不是avatar路径
            //后端要存储文件到数据库中，所以需要获取上传文件的路径的地址
            const avatar = req.file ? `/avataruploads/${req.file.filename}` : "";
            //将前端传来的信息存储在数据库中，向数据库中存数据
            //但是用户很多，到时候是谁更新了数据呢？所以要在数据库中添加一个字段，用来存储用户的唯一id
            //拿到Authorization头（兼容大小写），得到新生成的那个token。即跳转其它页面的token值
            const authHeader = req.headers['authorization'];
            const token = authHeader.split(" ")[1];
            const payload = JWT.verify(token);
            // console.log("提取token中的id为唯一值", payload._id);
            //调用UserService.upload方法，req传过来的值和payload._id传过去
            await UserService.upload(
                payload._id,
                username,
                genderNum,   // 转换后的数字放在第4个参数
                introduction,
                avatar,      // 文件路径放在第3个参数
            );
            //判断avatar是否为空，如果为空，就不更新头像，更新其他信息
            if (avatar) {
                //存储成功后，再次把数据返回给前端VUEX中，让前端来更新头像，性别等信息，页面要改变的
                return res.status(200).json({
                    code: "200",
                    message: "文件上传成功",
                    data: {
                        username: username, // 返回用户名
                        avatar: avatar, // 返回上传的文件路径
                        gender: genderNum, // 返回性别
                        introduction: introduction,// 返回简介
                        ActionType: "ok"//便于验证
                    }
                });
            } else {
                //存储成功后，再次把数据返回给前端VUEX中，让前端来更新头像，性别等信息，页面要改变的
                return res.status(200).json({
                    code: "200",
                    message: "文件上传成功",
                    data: {
                        username: username, // 返回用户名
                        // avatar: avatar, // 返回上传的文件路径
                        gender: genderNum, // 返回性别
                        introduction: introduction,// 返回简介
                        ActionType: "ok"//便于验证
                    }
                })
            }

        } catch (error) {
            console.error("上传文件错误:", error);
            return res.status(500).json({
                code: "500",
                message: "上传文件错误",
                error: error.message || "服务器内部错误"
            });
        }
    },
    //adduser
    adduser: async (req, res) => {
        try {
            console.log('完整请求头:', req.headers);
            console.log('完整请求体:', req.body); // 添加调试日志
            console.log('上传文件:', req.file); // 检查文件上传
            
            const { username, introduction, gender, role, password } = req.body;
            if(!username || !password) {
                return res.status(400).json({
                    code: '400',
                    message: '用户名和密码不能为空'
                });
            }
            
            const genderNum = Number(gender) || 0;
            const roleNum = Number(role) || 2;
            const avatar = req.file ? `/avataruploads/${req.file.filename}` : "";
            
            const result = await UserService.adduser(
                username,
                introduction,
                genderNum,
                roleNum,
                password,
                avatar
            );
            
            return res.status(200).json({
                code: '200',
                message: '添加成功',
                data: result
            });

        } catch (error) {
            console.error("adduser错误:", error);
            return res.status(500).json({
                code: '500',
                message: error.message || '用户创建失败'
            });
        }
    },
    //userlist-getlist
    getlist: async (req, res) => {
      try {
        const result = await UserService.getlist(req.params);
        // console.log('成功获取用户列表:', result);
        res.status(200).json({
          code: 200,
          message: 'Success',
          data: result,
        });
      } catch (err) {
        console.error('控制器错误详情:', err);
        res.status(500).json({
          code: 500,
          message: err.message || 'Internal Server Error',
          data: null
        });
      }
    },
    //userlist-putlist
    putlist: async (req, res) => {
        try {
          const result = await UserService.putlist(req.body);
          console.log('成功获取用户列表:', result);
          res.status(200).json({
            code: 200,
            message: '更新Success',
            data: result,
          });
        } catch (err) {
          console.error('控制器错误详情:', err);
          res.status(500).json({
            code: 500,
            message: err.message || 'Internal Server Error',
            data: null
          });
        }
      },
    //userlist-delete
    dellist: async (req, res) => {
        try {
            console.log(req.params.id)
            const result = await UserService.dellist({_id:req.params.id});
        }catch (err) {
            console.error('控制器错误详情:', err);
            res.status(500).json({
            code: 500,
            message: err.message,
            data:{
                ActionType: "ok"//便于验证
            }
            });
        }
    }
}

module.exports = UserController
