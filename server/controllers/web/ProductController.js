const ProductService = require("../../services/web/ProductService");  // 添加这行
const ProductController = {

    getlist: async (req, res) => {
        try{
           const result = await ProductService.getlist({_id:req.params.id})|| [];; 
           // 添加空值检查
           if(!result) {
               return res.status(404).json({
                   code: "404",
                   message: "未找到新闻数据"
               });
           }
           return res.status(200).json({
                data: result,
                code: "200",
                message: "获取新闻列表成功",
            });
        }catch(error){  // 修正变量名从err到error
            return res.status(500).json({
                code: "500",
                message: "获取新闻列表失败",
                error: error.message || "服务器内部错误"
            })
        }
    }
}
module.exports = ProductController;