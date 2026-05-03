const mongoose=require("mongoose")
//2.mangoose来创建模型，要引入Schema
const Schema=mongoose.Schema
//3.创建UserType(表的字段)
const UserType={
    username:String,
    password:String,
    //0保密，1女性，2男性 进行标识
    gender:Number,
    //人的简介
    introduction:String,
    //头像
    avatar:String,
    //角色是管理员1,还是编辑者2
    role:Number
}
//1.创建models下的user模型，对应的是users集合
// mongoose.model("user")
//4.对创建的user模型进行初始化，将创建的字段放里
const UserModel=mongoose.model("user",new Schema(UserType))

//导出创建的模型
module.exports=UserModel