const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/db.config');

module.exports = (req, res, next) => {
    // 1. 从请求头获取token
    const authHeader =req.headers.authorization || 
    req.headers.Authorization ||
    req.get('Authorization');
    console.log("Authorization头部:", authHeader);

    if (!authHeader) {
        return res.status(401).json({ error: '未提供Authorization头' });
    }
    // 2. 检查Bearer格式
    if (!authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Authorization头必须以Bearer开头' });
    }
    const token = authHeader.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ message: '未提供认证token' });
    }

    // 2. 验证token
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            console.error('JWT验证错误:', err);
            return res.status(403).json({ message: '无效的token' });
        }

        // 3. 将用户信息附加到请求对象
        req.user = decoded;
        next();
    });
};