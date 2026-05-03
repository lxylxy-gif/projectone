const NewsModel = require("../../models/NewsModel")

const NewsService={
   
    getlist:async({_id})=>{//使用解构
        try {
            return _id?await NewsModel.find({_id,isPublish:1}):await NewsModel.find({isPublish:1}).sort({editTime:-1})
        } catch (error) {
            console.error("错误:", error);
            throw new Error('失败:'+ err.message);
        }
    },
    getToplist:async({limit})=>{//使用解构
        try {
            //根据isPublish字段排序，排序根据editTime字段倒序，limit限制条数
            return await NewsModel.find({isPublish:1}).sort({editTime:-1}).limit(limit)
        } catch (error) {
            console.error("错误:", error);
            throw new Error('失败:'+ err.message);
        }
    },
   
    

}
module.exports=NewsService