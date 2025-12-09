import request from "./Network";
const historyApi = {
  // ================== 已作废  ==================
  // 用户查看查重
  findCheckRecordsByemail: async (email) => {
    try {
      const formData = new FormData();
      formData.append("email", email);
      const response = await request.post("findCheckRecordsByemail", formData);
      return response.data;
    } catch (error) {
      console.error("findCheckRecordsByemail 发生错误:", error);
    }
  },
  // 删除
  deleteByOrderNo: async (orderNo) => {
    try {
      const formData = new FormData();
      formData.append("orderNo", orderNo);
      const response = await request.post("deleteByOrderNo", formData);
      return response.data;
    } catch (error) {
      console.error("deleteByOrderNo 发生错误:", error);
    }
  },
  // ith 获取链接
  ithCheckGetReport: async (taskId) => {
    try {
      const formData = new FormData();
      formData.append("taskId", taskId);
      const response = await request.post("ithCheckGetReport", formData);
      return response.data;
    } catch (error) {
      console.error("ithCheckGetReport 发生错误:", error);
    }
  },
  // ith获取查重结果
  ithTextCheckCallBack: async (obj) => {
    try {
      const authKey = "33c9ddccc48f6025d421";
      const params = {
        taskId: obj.taskId,
        title: obj.title,
        authKey: authKey,
      };
      const response = await request.get("ithTextCheckCallBack", { params });
      return response.data;
    } catch (error) {
      console.error("ithTextCheckCallBack 发生错误:", error);
    }
  },
  // iw获取查重结果
  iwImgCheckCallBack: async (obj) => {
    try {
      const authKey = "33c9ddccc48f6025d421";
      const params = {
        taskId: obj.taskId,
        title: obj.title,
        authKey: authKey,
      };
      const response = await request.get("iwImgCheckCallBack", { params });
      return response.data;
    } catch (error) {
      console.error("iwImgCheckCallBack 发生错误:", error);
    }
  },

  // ================== 新接口  ==================
  // 分页查询查重任务记录
  findPageList: async (obj) => {
    try {
      const params = {
        pageNum: obj.pageNum,
        pageSize: obj.pageSize,
        title: obj.title,
        email: obj.email,
        type: obj.type,
      };
      const response = await request.post("/dedup/task/pageList", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },

  // 临时查看历史记录
  findRecordsPageList: async (obj) => {
    try {
      const params = {
        pageNum: obj.pageNum,
        pageSize: obj.pageSize,
        title: obj.title,
        email: obj.email,
        type: obj.type,
      };
      const response = await request.post("/dedup/task/pageListByEmail", params, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },


  // 根据订单号删除查重任务记录
  deleteById: async (id) => {
    try {
      const response = await request.get(`/dedup/task/delete`, {
        params: { id },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
  //   获取查重报告链接
  getReportLink: async (id) => {
    try {
      const response = await request.get(`/dedup/task/getNewUrl`, {
        params: { id },
      });
      return response.data;
    } catch (error) {
      console.error(error);
    }
  },
};
export default historyApi;
