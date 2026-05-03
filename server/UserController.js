upload:async(req,res)=>{
    // 添加文件处理逻辑
    if(!req.file) {
        return res.status(400).json({
            code: "400",
            error: "未接收到文件"
        });
    }
    
    // 返回文件信息
    return res.status(200).json({
        code: "200",
        data: {
            filename: req.file.filename,
            path: `/avataruploads/${req.file.filename}`
        }
    });
}