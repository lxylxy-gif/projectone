const ProductService = require("../../services/admin/ProductService");  // 添加这行
const ProductController = {
    add: async (req, res) => {
        try {
            // console.log('请求到达ProductController.add'); 
            const cover = req.file ? `/productuploads/${req.file.filename}` : "";
            //获取前端传来的数
            const {author,title, introduction,detail} = req.body;
            // 调用service文件,将数据传入service文件,进行处理
            const result = await ProductService.add({
                author,title,introduction,detail,cover,
                editTime:new Date(),
            });
            return res.json({
                message: "上传成功",
                data:{
                    result,
                    ActionType:"ok",//告诉前端上传成功，刷新页面
                } ,
                code: "200",
            });
        }catch(err){
            return res.status(500).json({
                code: "500",
                message: "上传文件错误",
                error: error.message || "服务器内部错误"
            });
        }
    },
    getlist: async (req, res) => {
        try{
           const result = await ProductService.getlist({_id:req.params.id}); 
           return res.status(200).json({
                data: result,
                code: "200",
                message: "获取新闻列表成功",
            });
        }catch(err){
            return res.status(500).json({
                code: "500",
                message: "上传文件错误",
                error: error.message || "服务器内部错误"
            })
        }
    },
    updatelist: async (req, res) => {
        try{
            const cover = req.file ? `/productuploads/${req.file.filename}` : "";
            // 确保路径格式正确
            // if(cover) {
            //     console.log("生成的封面路径:", cover); // 调试用
            // }
            // console.log(req.body,req.file);
            //获取前端传来的数
            const {title, introduction,detail,_id} = req.body;
            // 调用service文件,将数据传入service文件,进行处理
            const result = await ProductService.updatelist({
                _id,
                title,introduction,detail,
                cover,
                editTime:new Date(),
            });
            return res.json({
                message: "上传成功",
                data:{
                    result,
                    ActionType:"ok",//告诉前端上传成功，刷新页面
                } ,
                code: "200",
            });
        }catch(err){
            return res.status(500).json({
                code: "500",
                message: "上传文件错误",
                error: error.message || "服务器内部错误"
            })
        }
    },
    // publish: async (req, res) => {
    //     try{
    //         const result = await ProductService.publish({
    //             ...req.body,//解构
    //             editTime:new Date(),//每次编辑时间都要更新
    //         }); 
    //         return res.status(200).json({
    //                 data: result,
    //                 code: "200",
    //                 message: "上传publish成功",
    //                 ActionType:"ok",//告诉前端上传成功，刷新页面
    //             });
    //     }catch(err){ 
    //         return res.status(500).json({
    //             code: "500",
    //             message: "上传publish错误",
    //             error: error.message || "服务器内部错误"
    //         })
    //     }
    // },
    dellist: async (req, res) => { 
        try{
            const result = await ProductService.dellist({
                _id:req.params.id//解构
            }); 
            return res.status(200).json({
                    data: result,
                    code: "200",
                    message: "删除成功",
                    ActionType:"ok",//告诉删除成功，刷新页面
                });
        }catch(err){ 
            return res.status(500).json({
                code: "500",
                message: "删除错误",
                error: error.message || "服务器内部错误"
            })
        }
    },

}
module.exports = ProductController;
