const mongoose = require("mongoose");
const UserModel = require("./models/UserModel");

// 连接数据库并创建测试用户
async function createTestUser() {
    try {
        // 1. 连接数据库
        await mongoose.connect("mongodb://127.0.0.1:27017/company-system", {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("数据库连接成功");

        // 2. 创建测试用户数据
        const testUser = {
            username: "admin",
            password: "123456",
            gender: 1,
            introduction: "测试账号",
            avatar: "",
            role: 1
        };

        // 3. 保存用户数据
        const newUser = new UserModel(testUser);
        const savedUser = await newUser.save();
        console.log("用户创建成功:", savedUser);

        // 4. 查询确认
        const users = await UserModel.find();
        console.log("数据库中的所有用户:", users);

    } catch (error) {
        console.error("错误:", error);
    } finally {
        // 5. 关闭数据库连接
        await mongoose.connection.close();
        console.log("数据库连接已关闭");
    }
}

// 运行测试
createTestUser();