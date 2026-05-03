const jsonwebtoken = require("jsonwebtoken");
// // 强烈建议改为环境变量配置
const secret = process.env.JWT_SECRET || "writeByMyself";

const JWT = {
    generate(value, expires) {
        return jsonwebtoken.sign(value, secret, { expiresIn: expires });
    },
    verify(token) {
        try {
            if(!token) return false; // 添加空token检查
            
            const rawToken = token.startsWith('Bearer ') ? token.slice(7) : token;
            console.log("[JWT] 实际验证的Token:", rawToken);
            
            if(!rawToken.includes('.')) return false; // 添加基本格式检查
            // 
            return jsonwebtoken.verify(rawToken, secret);
        } catch(error) {
            console.error("[JWT] 详细验证错误:", error);
            return false;
        }
    }
};

module.exports = JWT