import { API_URL } from "./Network";
import request from "./Network";
const scanApi = {
    // 提交
    askSubmission: async (obj) => {
        try {
            const formData = new FormData();
            formData.append("checkCode", obj.checkCode);
            formData.append("goodsName", obj.goodsName);
            formData.append("title", obj.title);
            formData.append("txtContent", obj.txtContent);
            formData.append("type", obj.type);
            formData.append("file", obj.file);
            const response = await request.post("/plus/askSubmission",formData);
            return response;
        } catch (error) {
            console.error('/plus/askSubmission 发生错误:', error.message);
            throw error;
        }
    },
    // 获取支付状态
    startTurniCheck: async (orderId) => {
        try {
            const formData = new FormData();
            formData.append("orderId", orderId);
            const response = await request.post("/plus/startTurniCheck",formData);
            return response;
        } catch (error) {
            console.error('/plus/startTurniCheck 发生错误:', error.message);
            throw error;
        }
    },
};
export default scanApi;