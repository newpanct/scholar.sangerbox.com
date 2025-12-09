import request from "./Network";
const serverApi = {
  // ## document 文档处理
  // 统计文档字数
  statDocument: async (file) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await request.post(
        "/dedup/document/counter/word",
        formData
      );
      return response.data;
    } catch (error) {
      console.error("/dedup/document/counter/word", error.message);
      throw error;
    }
  },
  // 统计pdf
  statPdf: async (file) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      const response = await request.post(
        "/dedup/document/counter/pdf",
        formData
      );
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  // 统计图片数量（支持数组）
  statImage: async (files) => {
    try {
      const formData = new FormData();

      // 自动处理单文件 / 数组
      const fileList = Array.isArray(files) ? files : [files];

      fileList.forEach((file) => {
        formData.append("images", file);
      });

      const response = await request.post(
        "/dedup/document/counter/images",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      return response.data;
    } catch (error) {
      console.error("/dedup/document/counter/images", error.message);
      throw error;
    }
  },

  // ## order 查重订单

  /**
   *  创建支付查重订单
   * * @param {Object} obj
   * * @param {string} obj.amount 金额，单位分
   * * @param {string} obj.description 订单描述
   * * @param {string} obj.email 用户邮箱
   * * @param {Array} obj.files 文件列表，包含文件URL和文件大小
   * * @param {string} obj.title 订单标题
   * * @param {number} obj.count 查重字数或图片数量
   * * @param {number} obj.type 文件类型 0 文档 1pdf 2 图片
   * * @param {string} obj.firstName 用户名-名
   * * @param {string} obj.lastName 用户名-姓
   * @return {Object} 返回创建的订单信息
   *
   * */
  createDedupOrder: async (obj) => {
    try {
      const params = {
        amount: obj.amount,
        description: obj.description,
        email: obj.email,
        files: obj.files,
        title: obj.title,
        count: obj.count,
        type: obj.type,
        firstName: obj.firstName,
        lastName: obj.lastName,
      };
      const response = await request.post("/dedup/order/create", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("/dedup/order/create", error.message);
      throw error;
    }
  },
  // 获取支付微信二维码
  getWeChatPayQrCode: async (orderId) => {
    try {
      const params = {
        orderId: orderId,
        sangerBox: true,
      };
      const response = await request.post("/dedup/order/qrcode", params, {
        headers: {
          "Content-Type": "application/json",
        },
        responseType: "blob",
      });
      return response.data;
    } catch (error) {
      console.error("/dedup/order/qrcode", error.message);
      throw error;
    }
  },
  // 获取订单是否支付成功
  isPaySuccess: async (orderId) => {
    try {
      const response = await request.get("/dedup/order/isPaySuccess", {
        params: { orderId },
      });
      return response.data;
    } catch (error) {
      console.error("/dedup/order/isPaySuccess", error.message);
      throw error;
    }
  },
  // ## 查重任务
  /**
   *
   * @param {Object} obj
   * @param {number} obj.pageNum
   * @param {number} obj.pageSize
   * @param {string} obj.title
   * @param {string} obj.email
   * @returns {Object} 查重任务分页列表
   */
  getDedupTaskPageList: async (obj) => {
    try {
      const params = {
        pageNum: obj.pageNum,
        pageSize: obj.pageSize,
        title: obj.title,
        email: obj.email,
      };
      const response = await request.post("/dedup/task/pageList", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("/dedup/task/pageList", error.message);
      throw error;
    }
  },
  // 订单反馈
  feedback: async (obj) => {
    try {
      const params = {
        orderNo: obj.orderNo,
        email: obj.email,
        content: obj.content,
      };
      const response = await request.post("/dedup/feedback/add", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error("/dedup/feedback/add", error.message);
      throw error;
    }
  },
};
export default serverApi;
