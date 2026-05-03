//连接数据库,数据库的配置信息
const mongoose=require("mongoose")



// 设置mongoose选项，使其在连接失败时不会阻止应用启动
mongoose.set('bufferCommands', false);

// 尝试连接数据库，但不阻止服务器启动
try {
    mongoose.connect("mongodb://127.0.0.1:27017/company-system", { 
        serverSelectionTimeoutMS: 5000 // 设置较短的超时时间
    })
    .then(() => {
        console.log('MongoDB 连接成功');
    })
    .catch((error) => {
        console.error('MongoDB 连接失败:', error);
        console.log('服务器将继续启动，但数据库相关功能可能不可用');
    });

    mongoose.connection.on('error', (err) => {
        console.log('MongoDB 连接错误:', err);
        console.log('服务器将继续运行，但数据库相关功能可能不可用');
    });
} catch (err) {
    console.error('MongoDB 初始化错误:', err);
    console.log('服务器将继续启动，但数据库相关功能可能不可用');
}

// module.exports=mongoose

module.exports = {
    mongoose,
    JWT_SECRET: process.env.JWT_SECRET || "writeByMyself"
};

