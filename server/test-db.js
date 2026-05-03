const mongoose = require("mongoose");
const UserModel = require("./models/UserModel");

async function testConnection() {
    try {
        // 连接数据库
        await mongoose.connect("mongodb://127.0.0.1:27017/company-system");
        console.log("数据库连接成功");

        // 创建测试用户
        const testUser = new UserModel({
            username: "admin",
            password: "123456",
            gender: 1,
            introduction: "这是一个测试账号",
            avatar: "",
            role: 1
        });

        // 保存用户
        const savedUser = await testUser.save();
        console.log("用户创建成功:", savedUser);

        // 查询所有用户
        const users = await UserModel.find();
        console.log("所有用户:", users);

    } catch (error) {
        console.error("发生错误:", error);
    }
}

testConnection();