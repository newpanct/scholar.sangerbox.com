import { API_URL } from "./Network";
import request from "./Network";
const scanApi = {
    // 提交 测试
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
    // 获取支付状态 测试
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
    // itw查重
    textOrDocCheckSubmit:async (obj) => {
        try {
            const formData = new FormData();
            formData.append("fileType", obj.fileType);
            formData.append("title", obj.title);
            formData.append("email", obj.email);
            formData.append("authorFirst", obj.authorFirst);
            formData.append("authorLast", obj.authorLast);
            formData.append("text", obj.text);
            formData.append("file", obj.wordFile);
            formData.append("code", obj.code);
            const response = await request.post("textOrDocCheckSubmit",formData);
            return response.data;
        } catch (error) {
            console.error('textOrDocCheckSubmit 发生错误:', error);
        }
    },
    // 查看支付状态
    textOrDocConfirmCheck:async (obj) => {
        try {
            const formData = new FormData();
            formData.append("orderNo", obj.orderNo);
            formData.append("email", obj.email);
            const response = await request.post("textOrDocConfirmCheck",formData);
            return response.data;
        } catch (error) {
            console.error('textOrDocConfirmCheck 发生错误:', error);
        }
    },
    // 图片查重
    imgCheckSubmit:async (obj) => {
        try {
            const formData = new FormData();
            formData.append("fileType", obj.fileType);
            formData.append("title", obj.title);
            formData.append("email", obj.email);
            formData.append("authorFirst", obj.authorFirst);
            formData.append("authorLast", obj.authorLast);
            if(obj.imgfiles && obj.imgfiles.length > 0){
                const fileArray = obj.imgfiles.map(item => item.originFileObj);
                fileArray.forEach((img: any) => {
                formData.append(`imgfiles`, img);
                });
            }else{
                formData.append(`imgfiles`, null);
            }
            formData.append("file", obj.file);
            formData.append("code", obj.code);
            const response = await request.post("imgCheckSubmit",formData);
            return response.data;
        } catch (error) {
            console.error('imgCheckSubmit 发生错误:', error);
        }
    },
    // 图片查看支付状态
    imgConfirmCheck:async (obj) => {
        try {
            const formData = new FormData();
            formData.append("orderNo", obj.orderNo);
            formData.append("email", obj.email);
            const response = await request.post("imgConfirmCheck",formData);
            return response.data;
        } catch (error) {
            console.error('imgConfirmCheck 发生错误:', error);
        }
    },
    // 判断用户是否已注册
    isEmail:async (email) => {
        try {
            const formData = new FormData();
            formData.append("email", email);
            const response = await request.post("isEmail",formData);
            return response.data;
        } catch (error) {
            console.error('isEmail 发生错误:', error);
        }
    },
};
export default scanApi;