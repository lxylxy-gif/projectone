const { ElDropdownItem } = require("element-plus");
const ProductModel = require("../../models/ProductModel")

const ProductService={
   
    getlist:async({_id})=>{//使用解构
        try {
            return _id?await ProductModel.find({_id}):await ProductModel.find()
        } catch (error) {
            console.error("错误:", error);
            throw new Error('失败:'+ err.message);
        }
    },
   
    

}
module.exports=ProductService