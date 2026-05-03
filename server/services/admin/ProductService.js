const ProductModel = require("../../models/ProductModel")

const ProductService={
    //接收到了Controller传过来的数据,对数据操作
    add:async({author,title,introduction,detail,cover,editTime})=>{//使用解构
        try {
           const data=await ProductModel.create({
            author,title,introduction,detail,cover,editTime
           })
           return data
        } catch (error) {
            console.error("错误:", error);
            throw new Error('失败:'+ err.message);
        }
    },
    getlist:async({_id})=>{//使用解构
        try {
            return _id?await ProductModel.find({_id}):await ProductModel.find()
        } catch (error) {
            console.error("错误:", error);
            throw new Error('失败:'+ err.message);
        }
    },
    updatelist:async({_id,title,introduction,detail,cover,editTime})=>{//使用解构
        try {
            //如果cover没选择更新，要判断
            if(cover){//如果cover有值，就更新cover，没有就不更新cover
                return await ProductModel.updateOne(
                    {_id},
                    {$set:{//更新的内容
                        title,introduction,detail,cover,editTime
                    }}
                )
            }else{
                return await ProductModel.updateOne(
                    {_id},
                    {$set:{//更新的内容
                        title,introduction,detail,editTime
                    }}
                )
            }
            
        } catch (error) {
            console.error("错误:", error);
            throw new Error('失败:'+ err.message);
        }
    },
    dellist:async({_id})=>{//使用解构
        try {
            const data=await ProductModel.deleteOne({
                _id:_id
            })
            return data
        } catch (error) {
            console.error("错误:", error);
            throw new Error('失败:'+ err.message);
        }
    },
    // publish:async({_id,isPublish})=>{ 
    //     try {
    //         const data=await ProductModel.updateOne(
    //             {_id},
    //             {$set:{
    //                 isPublish,
    //                 editTime: new Date() 
    //             }}
    //         )
    //         return data
    //     }catch(err){
    //         console.error("错误:", err);
    //         throw err;
    //     }
    // }

}
module.exports=ProductService