const mongoose=require("mongoose")
//2.mangoose来创建模型，要引入Schema
const Schema=mongoose.Schema
//3.创建UserType(表的字段)
const NewsType={
    author: String,
    title:String,
    content:String,
    //类别
    category:Number,
    //新闻封面
    cover:String,
    isPublish:Number,//未发布，已发布
    editTime:Date,//编辑时间,根据编辑时间来排新闻
}
//1.创建models下的user模型，对应的是users集合
// mongoose.model("user")
//4.对创建的user模型进行初始化，将创建的字段放里
const NewsModel=mongoose.model("news",new Schema(NewsType))

//导出创建的模型
module.exports=NewsModel