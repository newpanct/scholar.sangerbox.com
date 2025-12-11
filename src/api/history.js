import request from "./Network";
const historyApi = {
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
