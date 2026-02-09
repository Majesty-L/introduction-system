// 成果墙API接口文件
import request from '@/utils/request';

// 模拟延迟
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * 查询作品列表（真实接口）
 * @param {Object} params - 请求参数
 * @param {string} params.email - 用户邮箱
 * @param {Array<number>} params.status - 状态数组 [1-待审核, 2-审核通过, 3-审核不通过, 4-已下架]
 * @returns {Promise}
 */
export const listWorks = (params) => request('/home/listWorks', params);

/**
 * 审核作品（真实接口）
 * @param {Object} params - 请求参数
 * @param {number} params.id - 作品ID（必填）
 * @param {number} params.status - 审核状态（必填）：1-待审核，2-审核通过，3-审核不通过，4-已下架
 * @param {string} params.reason - 审核原因（可选，审核不通过时建议填写）
 * @returns {Promise}
 */
export const reviewWork = (params) => request('/home/reviewWork', params);



// 静态作品数据
const mockArtworks = [
  {
    id: 1,
    title: "作品名称",
    author: "创作者名称",
    age: 8,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "水彩",
    images: [require("../../public/lessons/lessons_2022_1.webp"), require("../../public/lessons/lessons_2022_2.webp")],
    videos: [],
    status: "approved", // pending, approved, rejected
    uploadTime: "2024-01-15 10:30:00",
    uploader: "user1",
    rejectReason: "",
  },
  {
    id: 2,
    title: "作品名称",
    author: "创作者名称",
    age: 9,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "油画",
    images: [require("../../public/lessons/lessons_2022_2.webp")],
    videos: [],
    status: "approved",
    uploadTime: "2024-01-16 14:20:00",
    uploader: "user2",
    rejectReason: "",
  },
  {
    id: 3,
    title: "作品名称",
    author: "创作者名称",
    age: 10,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "彩铅",
    images: [require("../../public/lessons/lessons_2022_3.webp")],
    videos: [],
    status: "approved",
    uploadTime: "2024-01-17 09:15:00",
    uploader: "user1",
    rejectReason: "",
  },
  {
    id: 4,
    title: "作品名称",
    author: "创作者名称",
    age: 7,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "水粉",
    images: [require("../../public/lessons/lessons_2022_4.webp")],
    videos: [],
    status: "approved",
    uploadTime: "2024-01-18 16:45:00",
    uploader: "user3",
    rejectReason: "",
  },
  {
    id: 5,
    title: "作品名称",
    author: "创作者名称",
    age: 11,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "丙烯",
    images: [require("../../public/lessons/lessons_2022_5.webp")],
    videos: [],
    status: "approved",
    uploadTime: "2024-01-19 11:30:00",
    uploader: "user2",
    rejectReason: "",
  },
  {
    id: 6,
    title: "作品名称",
    author: "创作者名称",
    age: 8,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "水彩",
    images: [require("../../public/lessons/lessons_2022_6.webp")],
    videos: [],
    status: "pending",
    uploadTime: "2024-01-20 13:20:00",
    uploader: "user1",
    rejectReason: "",
  },
  {
    id: 7,
    title: "作品名称",
    author: "创作者名称",
    age: 9,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "素描",
    images: [require("../../public/lessons/lessons_2022_7.webp")],
    videos: [],
    status: "approved",
    uploadTime: "2024-01-21 15:10:00",
    uploader: "user4",
    rejectReason: "",
  },
  {
    id: 8,
    title: "作品名称",
    author: "创作者名称",
    age: 10,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "水彩",
    images: [require("../../public/lessons/lessons_2022_8.webp")],
    videos: [],
    status: "approved",
    uploadTime: "2024-01-22 10:00:00",
    uploader: "user3",
    rejectReason: "",
  },
  {
    id: 9,
    title: "作品名称",
    author: "创作者名称",
    age: 12,
    school: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    createTime: "2022-03-15",
    description: "这个作品是XXXXXXXXXXXXXXXXXXXXXXX",
    mediaType: "油画",
    images: [require("../../public/lessons/lessons_2023_1.webp")],
    videos: [],
    status: "approved",
    uploadTime: "2024-01-23 14:30:00",
    uploader: "user5",
    rejectReason: "",
  },
];

/**
 * 用户登录（真实接口）
 * @param {string} email - 用户邮箱
 * @param {string} password - 用户密码
 * @returns {Promise}
 */
export const login = (email, password) => {
  return request('/user/login', { email, password });
};

/**
 * 发送注册验证码（真实接口）
 * @param {string} email - 用户邮箱
 * @returns {Promise}
 */
export const sendRegisterCode = (email) => {
  return request('/user/sendRegisterCode', { email });
};

/**
 * 用户注册（真实接口）
 * @param {Object} params - 注册参数
 * @param {string} params.email - 用户邮箱
 * @param {string} params.code - 验证码
 * @param {string} params.password - 用户密码
 * @returns {Promise}
 */
export const register = (params) => {
  return request('/user/register', params);
};

/**
 * 发送重置密码验证码（真实接口）
 * @param {string} email - 用户邮箱
 * @returns {Promise}
 */
export const sendResetCode = (email) => {
  return request('/user/sendResetCode', { email });
};

/**
 * 重置密码（真实接口）
 * @param {Object} params - 重置密码参数
 * @param {string} params.email - 用户邮箱
 * @param {string} params.code - 验证码
 * @param {string} params.newPassword - 新密码
 * @returns {Promise}
 */
export const resetPassword = (params) => {
  return request('/user/resetPassword', params);
};

/**
 * 上传图片（真实接口）
 * @param {File} file - 图片文件
 * @returns {Promise<{code: number, data: string}>} 返回图片路径
 */
export const uploadImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  return request('/home/uploadImage', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

/**
 * 上传作品（真实接口）
 * @param {Object} params - 作品参数
 * @param {string} params.title - 作品名称
 * @param {Array<string>} params.pics - 图片路径数组
 * @param {string} params.author - 作者
 * @param {string} params.email - 邮箱
 * @param {string} params.region - 地区
 * @param {string} params.type - 作品类型
 * @param {string} params.description - 作品简介
 * @returns {Promise}
 */
export const uploadWork = (params) => {
  return request('/home/uploadWork', params);
};

// 获取所有作品（分页）
export const getAllArtworks = async (page = 1, pageSize = 12) => {
  // 使用真实接口，只查询状态为 2（审核通过）的作品
  const result = await listWorks('', [2]);
  
  if (result.success) {
    // 实现分页逻辑
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedData = result.data.slice(start, end);
    
    return {
      success: true,
      data: paginatedData,
      total: result.data.length,
      page: page,
      pageSize: pageSize,
    };
  }
  
  return result;
};

// 获取用户自己的作品
export const getMyArtworks = async () => {
  await delay();

  // 从localStorage获取当前用户信息
  const userStr = localStorage.getItem("user");
  if (!userStr) {
    return {
      success: false,
      message: "未登录",
    };
  }

  const user = JSON.parse(userStr);
  const myArtworks = mockArtworks.filter((item) => item.uploader === user.id);

  return {
    success: true,
    data: myArtworks,
  };
};

// 上传作品
export const uploadArtwork = async (formData) => {
  await delay(1000);

  // 模拟上传成功
  const newArtwork = {
    id: mockArtworks.length + 1,
    ...formData,
    status: "pending",
    uploadTime: new Date().toLocaleString("zh-CN"),
    uploader: JSON.parse(localStorage.getItem("user") || "{}").id || "unknown",
  };

  mockArtworks.push(newArtwork);

  return {
    success: true,
    message: "上传成功，等待审核",
    artworkId: newArtwork.id,
  };
};

// 删除作品
export const deleteArtwork = async (artworkId) => {
  await delay();

  const index = mockArtworks.findIndex((item) => item.id === artworkId);
  if (index > -1) {
    mockArtworks.splice(index, 1);
    return {
      success: true,
      message: "删除成功",
    };
  } else {
    return {
      success: false,
      message: "作品不存在",
    };
  }
};

// 审核作品
export const reviewArtwork = async (artworkId, status, reason = "") => {
  await delay();

  const artwork = mockArtworks.find((item) => item.id === artworkId);
  if (artwork) {
    artwork.status = status;
    if (status === "rejected") {
      artwork.rejectReason = reason;
    }
    return {
      success: true,
      message: "审核成功",
    };
  } else {
    return {
      success: false,
      message: "作品不存在",
    };
  }
};

// 获取待审核作品
export const getPendingArtworks = async () => {
  // 使用真实接口，查询状态为 1（待审核）的作品
  return await listWorks('', [1]);
};

// 获取所有作品（管理员用）
export const getAllArtworksForAdmin = async (statusFilter = "all") => {
  // 根据状态过滤器确定要查询的状态码
  let statusCodes = [];
  
  if (statusFilter === "all") {
    statusCodes = [1, 2, 3, 4]; // 所有状态
  } else if (statusFilter === "pending") {
    statusCodes = [1]; // 待审核
  } else if (statusFilter === "approved") {
    statusCodes = [2]; // 审核通过
  } else if (statusFilter === "rejected") {
    statusCodes = [3]; // 审核不通过
  } else if (statusFilter === "offline") {
    statusCodes = [4]; // 已下架
  } else {
    statusCodes = [1, 2, 3, 4]; // 默认所有状态
  }
  
  // 使用真实接口查询
  return await listWorks('', statusCodes);
};
