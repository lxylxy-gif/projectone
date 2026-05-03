// 格式化时间
import moment from 'moment';
moment.locale('zh-cn');  // 设置为中文
const formatTime = {
    getTime:(timestamp)=>{ 
        return moment(timestamp).format('YYYY-MM-DD HH:mm:ss');
    }
}
export default formatTime;