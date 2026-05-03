const UserModel = require("../../models/UserModel")

const UserService={
    //接收到了Controller传过来的数据,对数据操作
    login:async(username,password)=>{//使用解构
      
        try {
            console.log("【Service】正在查询用户:", { username, password });
            const result = await UserModel.find({
                username: username,
                password: password
            });
            console.log("查询结果:", result);
            return result;
        } catch (error) {
            console.error("登录查询错误:", error);
            throw error;
        }
    },
    //添加创建用户的方法
    createUser: async (userData) => {
        // const newUser = new UserModel(userData);
        // return await newUser.save();
        try {
            const newUser = new UserModel(userData);
            return await newUser.save();
        } catch (error) {
            console.error("创建用户错误:", error);
            throw error;
        }
    },
    //upload方法更新
    upload: async (_id, username, gender, introduction,avatar) => {
        try{//更新用户信息到数据库中
            //判断avatar是否为空，如果为空，就不更新头像，更新其他信息
            if(avatar){
                return await UserModel.updateOne(
                    {_id},
                    {
                        $set:{
                            username,
                            gender,
                            introduction,
                            avatar
                        }
                    }
                )
            }else{
                return await UserModel.updateOne(
                    {_id},
                    {
                        $set:{
                            username,
                            gender,
                            introduction,
                        }
                    }
                )
            }

        }catch(error){
            console.error("上传数据库错误:", error);
            throw error;
        }
    },
    //adduser方法条件添加
    adduser: async (username,introduction,genderNum, roleNum,password,avatar) => {
        try{
            console.log('接收到的用户数据:', {username,introduction,genderNum,roleNum,password,avatar});
            const newUser = await UserModel.create({
                username,
                introduction,
                gender: genderNum,  // 确保字段名与模型一致
                role: roleNum,     // 确保字段名与模型一致
                password,
                avatar
            });
            console.log('创建的用户:', newUser);
            return newUser;  // 确保返回新创建的用户对象
        }catch(error){
            console.error("添加数据库错误:", error);
            throw error;
        }
    },
    //getlist方法获取/查询
    getlist : async ({id}) => {
        // try {
        //     const users = await UserModel.find();
        //     return users;
        // } catch (err) {
        //     console.error('用户列表查询错误:', err);
        //     throw new Error('获取用户列表失败: ' + err.message);
        // }
        // const users = await UserModel.find({},['username']);
        // return users;
        try {
            const users = await UserModel.find({},['username','password','role','avatar','introduction','gender']);
            // console.log('查询到的用户列表:', users);
            return id?UserModel.find({_id:id},['username','password','role','introduction']):users;
        } catch (err) {
            console.error('用户列表查询错误:', err);
            throw new Error('获取用户列表失败: ' + err.message);
        }
    },
    //putlist方法更新用户信息
    putlist : async (body) => {
        try {
            const users = await UserModel.updateOne({_id:body._id},{$set: body});
            return users;
        }catch (err) {
            console.error('用户列表更新错误:', err);
            throw new Error('用户更新失败:'+ err.message);
        }
    },
    //dellist方法
    dellist : async ({_id}) => {
        try {
            const users = await UserModel.deleteOne({_id});
        }catch (err) {
            console.error('用户列表删除错误:', err);
            throw new Error('用户删除失败:'+ err.message);
        }
    }
}
module.exports=UserService