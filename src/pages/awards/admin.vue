
<template>
  <div class="admin-container">
    <!-- 登录页面 -->
    <div v-if="!isLoggedIn" class="login-page">
      <div class="login-box">
        <div class="login-header">
          <a-icon type="lock" class="lock-icon" />
          <h2>管理员登录</h2>
          <p>请输入管理员密码</p>
        </div>
        <a-form class="login-form">
          <a-form-item>
            <a-input-password
              v-model="password"
              size="large"
              placeholder="请输入密码"
              @pressEnter="handleLogin"
            >
              <a-icon slot="prefix" type="lock" style="color: rgba(0,0,0,.25)" />
            </a-input-password>
          </a-form-item>
          <a-form-item>
            <a-button
              type="primary"
              size="large"
              block
              @click="handleLogin"
              :loading="loginLoading"
            >
              登录
            </a-button>
          </a-form-item>
          <div v-if="loginError" class="login-error">
            <a-icon type="exclamation-circle" />
            {{ loginError }}
          </div>
        </a-form>
      </div>
    </div>

    <!-- 作品详情页面（全屏） -->
    <div v-if="showDetailPage" class="detail-page-wrapper">
      <UploadWorkForm
        :editing-work="detailWorkData"
        :view-mode="true"
        @back="closeDetailPage"
      />
      
      <!-- 审核操作按钮（固定在底部） -->
      <div v-if="currentWork" class="detail-actions-bar">
        <div class="actions-content">
          <!-- 状态标签 -->
          <div class="status-tags">
            <a-tag 
              v-if="currentWork.status === 1"
              color="orange"
              class="status-tag"
            >
              <a-icon type="clock-circle" />
              待审核
            </a-tag>
            <a-tag 
              v-if="currentWork.status === 2"
              color="green"
              class="status-tag"
            >
              <a-icon type="check-circle" />
              审核通过
            </a-tag>
            <a-tag 
              v-if="currentWork.status === 3"
              color="red"
              class="status-tag"
            >
              <a-icon type="close-circle" />
              审核不通过
            </a-tag>
            <a-tag 
              v-if="currentWork.status === 4"
              color="volcano"
              class="status-tag"
            >
              <a-icon type="stop" />
              已下架
            </a-tag>
          </div>
          
          <!-- 操作按钮 -->
          <div class="action-buttons">
            <!-- 待审核或审核不通过：显示通过/驳回按钮 -->
            <a-button 
              v-if="currentWork.status === 1 || currentWork.status === 3"
              type="primary"
              size="large"
              @click="handleApprove(currentWork)"
            >
              <a-icon type="check-circle" />
              通过
            </a-button>
            <a-button 
              v-if="currentWork.status === 1 || currentWork.status === 3"
              type="danger"
              size="large"
              @click="handleReject(currentWork)"
            >
              <a-icon type="close-circle" />
              驳回
            </a-button>
            
            <!-- 审核通过：显示下架按钮 -->
            <a-button 
              v-if="currentWork.status === 2"
              type="danger"
              size="large"
              @click="handleToggleOnline(currentWork, false)"
            >
              <a-icon type="stop" />
              下架
            </a-button>
            
            <!-- 已下架：显示上架按钮 -->
            <a-button 
              v-if="currentWork.status === 4"
              type="primary"
              size="large"
              @click="handleToggleOnline(currentWork, true)"
            >
              <a-icon type="upload" />
              上架
            </a-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 左侧菜单 -->
    <div v-if="isLoggedIn" v-show="!showDetailPage" class="admin-sidebar">
      <div class="sidebar-header">
        <a-icon type="dashboard" />
        <span>作品管理</span>
      </div>
      
      <div class="sidebar-menu">
        <div 
          class="menu-item" 
          :class="{ active: activeTab === 'new' }"
          @click="activeTab = 'new'"
        >
          <a-icon type="plus-circle" />
          <span>新闻稿管理</span>
        </div>
        
        <div 
          class="menu-item" 
          :class="{ active: activeTab === 'pending' }"
          @click="activeTab = 'pending'"
        >
          <a-icon type="clock-circle" />
          <span>成果墙作品审核</span>
          <a-badge 
            v-if="pendingCount > 0" 
            :count="pendingCount" 
            class="menu-badge"
          />
        </div>
        
        <div 
          class="menu-item" 
          :class="{ active: activeTab === 'approved' }"
          @click="activeTab = 'approved'"
        >
          <a-icon type="check-circle" />
          <span>成果墙作品管理</span>
        </div>
      </div>
    </div>

    <!-- 右侧内容区 -->
    <div v-if="isLoggedIn" v-show="!showDetailPage" class="admin-main">
      <!-- 新闻稿管理 -->
      <div v-if="activeTab === 'new'" class="content-section">
        <div class="empty-placeholder">
          <a-icon type="file-text" />
          <p>新闻稿管理功能开发中...</p>
        </div>
      </div>

      <!-- 待审核作品表格 -->
      <div v-if="activeTab === 'pending'" class="content-section">
        <a-table 
          :columns="pendingColumns" 
          :data-source="pendingWorks" 
          :pagination="false"
          :row-key="record => record.id"
          :locale="{ emptyText: '暂无待审核作品' }"
          :scroll="{ x: true }"
        >
          <template slot="cover" slot-scope="text, record">
            <div class="table-cover" @click="previewImage(record.pics[0])">
              <img :src="record.pics[0]" alt="" />
            </div>
          </template>
          
          <template slot="author" slot-scope="text">
            <span class="table-text">{{ text }}</span>
          </template>
          
          <template slot="createTime" slot-scope="text">
            <span class="table-text">{{ text }}</span>
          </template>
          
          <template slot="type" slot-scope="text">
            <span class="table-text">{{ text || '平面设计' }}</span>
          </template>
          
          <template slot="status" slot-scope="text, record">
            <a-tag v-if="record.status === 1" color="orange">
              <a-icon type="clock-circle" />
              待审核
            </a-tag>
            <a-tag v-else-if="record.status === 3" color="red">
              <a-icon type="close-circle" />
              审核不通过
            </a-tag>
          </template>          
          <template slot="action" slot-scope="text, record">
            <div class="table-actions">
              <a-button 
                type="link" 
                icon="eye"
                title="查看详情"
                @click="viewWork(record)"
              />
              <a-button 
                type="link" 
                icon="check-circle"
                title="审核通过"
                style="color: #52c41a"
                @click="handleApprove(record)"
              />
              <a-button 
                type="link" 
                icon="close-circle"
                title="审核驳回"
                style="color: #ff4d4f"
                @click="handleReject(record)"
              />
            </div>
          </template>
        </a-table>
      </div>

      <!-- 已通过作品表格 -->
      <div v-if="activeTab === 'approved'" class="content-section">
        <a-table 
          :columns="approvedColumns" 
          :data-source="approvedWorks" 
          :pagination="false"
          :row-key="record => record.id"
          :locale="{ emptyText: '暂无已通过作品' }"
          :scroll="{ x: true }"
        >
          <template slot="cover" slot-scope="text, record">
            <div class="table-cover" @click="previewImage(record.pics[0])">
              <img :src="record.pics[0]" alt="" />
            </div>
          </template>
          
          <template slot="author" slot-scope="text">
            <span class="table-text">{{ text }}</span>
          </template>
          
          <template slot="createTime" slot-scope="text">
            <span class="table-text">{{ text }}</span>
          </template>
          
          <template slot="type" slot-scope="text">
            <span class="table-text">{{ text || '平面设计' }}</span>
          </template>
          
          <template slot="status" slot-scope="text, record">
            <a-tag v-if="record.status === 2" color="green">
              <a-icon type="check-circle" />
              审核通过
            </a-tag>
            <a-tag v-else-if="record.status === 4" color="volcano">
              <a-icon type="stop" />
              已下架
            </a-tag>
          </template>
          
          <template slot="action" slot-scope="text, record">
            <div class="table-actions">
              <a-button 
                type="link" 
                icon="eye"
                title="查看详情"
                @click="viewWork(record)"
              />
              <a-button 
                v-if="record.status === 2"
                type="link" 
                icon="stop"
                title="下架作品"
                style="color: #ff7a45"
                @click="handleToggleOnline(record, false)"
              />
              <a-button 
                v-else-if="record.status === 4"
                type="link" 
                icon="upload"
                title="上架作品"
                style="color: #52c41a"
                @click="handleToggleOnline(record, true)"
              />
            </div>
          </template>
        </a-table>
      </div>
    </div>



    <!-- 拒绝原因弹窗 -->
    <a-modal
      v-model="rejectModalVisible"
      title="拒绝作品"
      :width="600"
      okText="确定"
      cancelText="取消"
      @ok="confirmReject"
      @cancel="cancelReject"
    >
      <div class="reject-modal-content">
        <p class="reject-tip">请输入拒绝原因：</p>
        <a-textarea
          v-model="rejectReason"
          placeholder="请输入拒绝原因，将通知给上传者"
          :rows="4"
          :max-length="200"
        />
      </div>
    </a-modal>

    <!-- 图片预览 -->
    <a-modal
      v-model="previewVisible"
      :footer="null"
      :width="800"
      centered
    >
      <img :src="previewImageUrl" style="width: 100%" alt="" />
    </a-modal>
  </div>
</template>

<script>
import { 
  listWorks,
  reviewWork,
} from "@/api/artwork";
import UploadWorkForm from "@/components/UploadWorkForm.vue";

export default {
  name: "AdminPage",
  components: {
    UploadWorkForm,
  },
  data() {
    return {
      isLoggedIn: false,
      password: "",
      loginLoading: false,
      loginError: "",
      activeTab: "pending", // new: 新闻稿, pending: 待审核, approved: 已通过
      pendingWorks: [],
      approvedWorks: [],
      rejectModalVisible: false,
      showDetailPage: false,
      rejectReason: "",
      currentWork: null,
      previewVisible: false,
      previewImageUrl: "",
      
      // 待审核作品表格列
      pendingColumns: [
        {
          title: '封面图',
          dataIndex: 'cover',
          key: 'cover',
          width: 80,
          scopedSlots: { customRender: 'cover' },
        },
        {
          title: '作品名称',
          dataIndex: 'title',
          key: 'title',
          width: 80,
          scopedSlots: { customRender: 'title' },
        },
        {
          title: '作者',
          dataIndex: 'author',
          key: 'author',
          width: 100,
          scopedSlots: { customRender: 'author' },
        },
        {
          title: '上传时间',
          dataIndex: 'createTime',
          key: 'createTime',
          width: 140,
          scopedSlots: { customRender: 'createTime' },
        },
        {
          title: '分类',
          dataIndex: 'type',
          key: 'type',
          width: 100,
          scopedSlots: { customRender: 'type' },
        },
        {
          title: '状态',
          dataIndex: 'status',
          key: 'status',
          width: 100,
          scopedSlots: { customRender: 'status' },
        },
        {
          title: '操作',
          key: 'action',
          width: 120,
          fixed: 'right',
          scopedSlots: { customRender: 'action' },
        },
      ],
      
      // 已通过作品表格列
      approvedColumns: [
        {
          title: '封面图',
          dataIndex: 'cover',
          key: 'cover',
          width: 80,
          scopedSlots: { customRender: 'cover' },
        },
        {
          title: '作品名称',
          dataIndex: 'title',
          key: 'title',
          width: 80,
          scopedSlots: { customRender: 'title' },
        },
        {
          title: '作者',
          dataIndex: 'author',
          key: 'author',
          width: 100,
          scopedSlots: { customRender: 'author' },
        },
        {
          title: '上传时间',
          dataIndex: 'createTime',
          key: 'createTime',
          width: 140,
          scopedSlots: { customRender: 'createTime' },
        },
        {
          title: '分类',
          dataIndex: 'type',
          key: 'type',
          width: 100,
          scopedSlots: { customRender: 'type' },
        },
        {
          title: '状态',
          dataIndex: 'status',
          key: 'status',
          width: 100,
          scopedSlots: { customRender: 'status' },
        },
        {
          title: '操作',
          key: 'action',
          width: 120,
          fixed: 'right',
          scopedSlots: { customRender: 'action' },
        },
      ],
    };
  },
  computed: {
    pendingCount() {
      // 只统计待审核（status=1）的数量
      return this.pendingWorks.filter(work => work.status === 1).length;
    },
    approvedCount() {
      return this.approvedWorks.length;
    },
    // 转换作品数据为表单组件需要的格式（按照接口协议）
    detailWorkData() {
      if (!this.currentWork) return null;
      return {
        title: this.currentWork.title,
        pics: this.currentWork.pics || [],
        author: this.currentWork.author,
        region: this.currentWork.region,
        type: this.currentWork.type,
        description: this.currentWork.description,
        createTime: this.currentWork.createTime,
        status: this.currentWork.status,
        originalData: this.currentWork // 保留原始数据用于其他用途
      };
    },
  },
  mounted() {
    // 确保页面可以滚动（修复从登录弹窗跳转过来时body.overflow可能为hidden的问题）
    document.body.style.overflow = '';
    // 检查登录状态
    const loggedIn = sessionStorage.getItem('adminLoggedIn');
    if (loggedIn === 'true') {
      this.isLoggedIn = true;
      this.loadData();
    }
  },
  watch: {
    // 监听tab切换，调用对应接口
    activeTab(newTab) {
      if (newTab === 'pending') {
        this.loadPendingWorks();
      } else if (newTab === 'approved') {
        this.loadApprovedWorks();
      }
      // new tab暂时不需要加载数据
    }
  },
  methods: {
    // 登录处理
    handleLogin() {
      this.loginError = "";
      
      if (!this.password) {
        this.loginError = "请输入密码";
        return;
      }
      
      this.loginLoading = true;
      
      // 模拟登录延迟
      setTimeout(() => {
        // 固定密码：admin123
        if (this.password === "admin123") {
          this.isLoggedIn = true;
          sessionStorage.setItem('adminLoggedIn', 'true');
          this.$message.success("登录成功");
          this.loadData();
        } else {
          this.loginError = "密码错误，请重试";
        }
        this.loginLoading = false;
      }, 500);
    },
    // 加载数据
    async loadData() {
      await Promise.all([
        this.loadPendingWorks(),
        this.loadApprovedWorks()
      ]);
    },

    // 加载待审核作品（包含待审核和审核不通过）
    async loadPendingWorks() {
      try {
        const pendingRes = await listWorks({ status: [1, 3] });
        this.pendingWorks = pendingRes || [];
      } catch (error) {
        console.error(error);
      }
    },

    // 加载已通过作品（包含审核通过和已下架）
    async loadApprovedWorks() {
      try {
        const approvedRes = await listWorks({ status: [2, 4] });
        this.approvedWorks = approvedRes || [];
      } catch (error) {
        console.error(error);
      }
    },

    // 查看作品详情
    viewWork(work) {
      this.currentWork = work;
      this.showDetailPage = true;
    },

    // 关闭详情页面
    closeDetailPage() {
      this.showDetailPage = false;
      this.currentWork = null;
    },

    // 通过作品
    handleApprove(work) {
      this.$confirm({
        title: "确认通过",
        content: `确定通过作品《${work.title}》吗？`,
        okText: "确定",
        cancelText: "取消",
        onOk: async () => {
          try {
            await reviewWork({ 
              id: work.id, 
              status: 2  // 2-审核通过
            });
            this.$message.success("审核通过");
            this.closeDetailPage();
            this.loadData();
          } catch (error) {
            console.error(error);
          }
        },
      });
    },

    // 拒绝作品
    handleReject(work) {
      this.currentWork = work;
      this.rejectReason = "";
      this.rejectModalVisible = true;
    },

    // 确认拒绝
    async confirmReject() {
      if (!this.rejectReason.trim()) {
        this.$message.warning("请输入拒绝原因");
        return;
      }

      try {
        await reviewWork({
          id: this.currentWork.id,
          status: 3,  // 3-审核不通过
          reason: this.rejectReason
        });
        this.$message.success("已拒绝");
        this.rejectModalVisible = false;
        this.closeDetailPage();
        this.loadData();
      } catch (error) {
        console.error(error);
      }
    },

    // 取消拒绝
    cancelReject() {
      this.rejectModalVisible = false;
      this.rejectReason = "";
      // 不清空currentWork，保持详情页显示
    },

    // 切换上架/下架状态
    handleToggleOnline(work, isOnline) {
      const action = isOnline ? "上架" : "下架";
      const actionDesc = isOnline 
        ? "上架后作品将重新在成果墙显示。" 
        : "下架后作品将从成果墙移除。";
      
      this.$confirm({
        title: `确认${action}`,
        content: `确定${action}作品《${work.title}》吗？${actionDesc}`,
        okText: "确定",
        okType: isOnline ? "primary" : "danger",
        cancelText: "取消",
        onOk: async () => {
          try {
            await reviewWork({
              id: work.id,
              status: isOnline ? 2 : 4  // 2-审核通过(上架), 4-已下架
            });
            this.$message.success(`已${action}`);
            
            // 如果在详情页，关闭详情页
            if (this.showDetailPage) {
              this.closeDetailPage();
            }
            
            // 重新加载数据
            this.loadData();
          } catch (error) {
            console.error(error);
          }
        },
      });
    },

    // 下架作品（保留旧方法以兼容）
    handleOffline(work) {
      this.handleToggleOnline(work, false);
    },

    // 预览图片
    previewImage(imageUrl) {
      this.previewImageUrl = imageUrl;
      this.previewVisible = true;
    },
  },
};
</script>

<style lang="less" scoped>
.admin-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #f5f5f5;
  position: relative;
}

// 登录页面
.login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;

  .login-box {
    background: white;
    border-radius: 1.5rem;
    padding: 4rem 3rem;
    width: 100%;
    max-width: 45rem;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);

    .login-header {
      text-align: center;
      margin-bottom: 3rem;

      .lock-icon {
        font-size: 5rem;
        color: #667eea;
        margin-bottom: 1.5rem;
      }

      h2 {
        font-size: 2.4rem;
        font-weight: 600;
        color: #333;
        margin-bottom: 0.8rem;
      }

      p {
        font-size: 1.5rem;
        color: #999;
        margin: 0;
      }
    }

    .login-form {
      .ant-form-item {
        margin-bottom: 2rem;
      }

      .ant-input-password,
      .ant-input {
        font-size: 1.5rem;
        border-radius: 0.8rem;
      }

      .ant-btn {
        height: 4.5rem;
        font-size: 1.6rem;
        font-weight: 500;
        border-radius: 0.8rem;
        margin-top: 1rem;
      }

      .login-error {
        color: #ff4d4f;
        font-size: 1.4rem;
        text-align: center;
        margin-top: -1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;

        .anticon {
          font-size: 1.6rem;
        }
      }
    }
  }
}

// 左侧菜单
.admin-sidebar {
  width: 28rem;
  background: white;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  bottom: 0;
  z-index: 10;

  .sidebar-header {
    padding: 3rem 2.5rem;
    border-bottom: 1px solid #f0f0f0;
    display: flex;
    align-items: center;
    gap: 1.2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;

    .anticon {
      font-size: 2.4rem;
    }

    span {
      font-size: 2rem;
      font-weight: 600;
    }
  }

  .sidebar-menu {
    flex: 1;
    padding: 2rem 0;

    .menu-item {
      padding: 1.8rem 2.5rem;
      display: flex;
      align-items: center;
      gap: 1.2rem;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      color: #666;

      .anticon {
        font-size: 2rem;
      }

      span {
        font-size: 1.6rem;
        font-weight: 500;
      }

      .menu-badge {
        position: absolute;
        right: 2.5rem;
      }

      &:hover {
        background: #f5f5f5;
        color: #667eea;
      }

      &.active {
        background: linear-gradient(90deg, #ffeaa7 0%, #fdcb6e 100%);
        color: #2d3436;
        border-radius: 2.5rem;
        margin: 0 1rem;
        padding-left: 1.5rem;

        .anticon {
          color: #2d3436;
        }
      }
    }
  }
}

// 右侧内容区
.admin-main {
  flex: 1;
  margin-left: 28rem;
  margin-top: 0;
  padding: 3rem;
  max-width: calc(100vw - 28rem);

  .content-section {
    background: white;
    border-radius: 1rem;
    padding: 2.5rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

    .empty-placeholder {
      text-align: center;
      padding: 8rem 0;

      .anticon {
        font-size: 8rem;
        color: #d9d9d9;
        margin-bottom: 2rem;
      }

      p {
        font-size: 1.8rem;
        color: #999;
        margin: 0;
      }
    }
  }
}

// 表格样式
/deep/ .ant-table {
  font-size: 1.5rem;

  .ant-table-thead > tr > th {
    background: #fafafa;
    color: #999;
    font-weight: 500;
    font-size: 1.4rem;
    padding: 1.6rem 1.2rem;
    border-bottom: 1px solid #f0f0f0;
  }

  .ant-table-tbody > tr > td {
    padding: 1.6rem 1.2rem;
    border-bottom: 1px solid #f5f5f5;
  }

  .ant-table-tbody > tr:hover > td {
    background: #fafafa;
  }

  .table-cover {
    width: 6rem;
    height: 6rem;
    border-radius: 0.6rem;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      transform: scale(1.1);
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .table-text {
    color: #333;
    font-size: 1.5rem;
  }

  .table-actions {
    display: flex;
    gap: 0.5rem;

    .ant-btn-link {
      font-size: 1.8rem;
      padding: 0.4rem 0.8rem;
    }
  }
}

// 拒绝原因弹窗
.reject-modal-content {
  .reject-tip {
    font-size: 1.5rem;
    color: #333;
    margin-bottom: 1.2rem;
  }

  .ant-input {
    font-size: 1.4rem;
  }
}

// 详情页底部操作栏样式
.detail-page-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #f5f5f5;
  z-index: 100;
  overflow-y: auto;
  padding-bottom: 10rem; // 为底部操作栏留出空间

  .detail-actions-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: white;
    box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.1);
    z-index: 101;
    padding: 2rem 0;

    .actions-content {
      max-width: 120rem;
      margin: 0 auto;
      padding: 0 3rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 2rem;

      .status-tags {
        display: flex;
        gap: 1rem;
        align-items: center;

        .status-tag {
          font-size: 1.5rem;
          padding: 0.6rem 1.5rem;
          border-radius: 0.6rem;
          margin: 0;

          .anticon {
            margin-right: 0.5rem;
          }
        }
      }

      .action-buttons {
        display: flex;
        gap: 1.5rem;

        .ant-btn {
          min-width: 12rem;
          height: 4.5rem;
          font-size: 1.6rem;
          font-weight: 500;
          border-radius: 0.8rem;

          .anticon {
            font-size: 1.8rem;
          }
        }
      }
    }
  }
}

// 展开的头部导航
@media (min-width: 961px) {
  .admin-sidebar {
    top: 6rem;
  }
}
// 响应式设计 - 平板
@media (max-width: 960px) {
  .admin-sidebar {
    width: 24rem;

    .sidebar-header {
      padding: 2.5rem 2rem;

      .anticon {
        font-size: 2rem;
      }

      span {
        font-size: 1.8rem;
      }
    }

    .sidebar-menu {
      .menu-item {
        padding: 1.5rem 2rem;

        .menu-badge {
          right: -0.5rem;
        }

        .anticon {
          font-size: 1.8rem;
        }

        span {
          font-size: 1.5rem;
        }
      }
    }
  }

  .admin-main {
    margin-left: 24rem;
    margin-top: 0;
    padding: 2.5rem;
    max-width: calc(100vw - 24rem);
  }

  .detail-page-wrapper {
    top: 0;
  }
}

// 响应式设计 - 手机
@media (max-width: 960px) {
  .login-page {
    padding: 1.5rem;

    .login-box {
      padding: 3rem 2rem;
      border-radius: 1.2rem;

      .login-header {
        margin-bottom: 2.5rem;

        .lock-icon {
          font-size: 4rem;
        }

        h2 {
          font-size: 2rem;
        }

        p {
          font-size: 1.4rem;
        }
      }

      .login-form {
        .ant-input-password,
        .ant-input {
          font-size: 1.4rem;
        }

        .ant-btn {
          height: 4rem;
          font-size: 1.5rem;
        }

        .login-error {
          font-size: 1.3rem;
        }
      }
    }
  }

  .admin-container {
    flex-direction: column;
  }

  .admin-sidebar {
    width: 100%;
    position: relative;
    height: auto;
    z-index: 10;

    .sidebar-header {
      padding: 2rem 1.5rem;

      .anticon {
        font-size: 1.8rem;
      }

      span {
        font-size: 1.6rem;
      }
    }

    .sidebar-menu {
      padding: 1.5rem 0;
      display: flex;
      overflow-x: auto;
      white-space: nowrap;

      .menu-item {
        padding: 1.2rem 2rem;
        flex-shrink: 0;

        .anticon {
          font-size: 1.6rem;
        }

        span {
          font-size: 1.4rem;
        }

        &.active {
          margin: 0 0.5rem;
        }
      }
    }
  }

  .admin-main {
    margin-left: 0;
    margin-top: 0;
    padding: 2rem 1.5rem;
    max-width: 100vw;

    .content-section {
      padding: 1.5rem;
      border-radius: 0.8rem;

      .empty-placeholder {
        padding: 5rem 0;

        .anticon {
          font-size: 6rem;
        }

        p {
          font-size: 1.6rem;
        }
      }
    }
  }

  /deep/ .ant-table {
    font-size: 1.3rem;

    .ant-table-thead > tr > th {
      font-size: 1.2rem;
      padding: 1.2rem 0.8rem;
    }

    .ant-table-tbody > tr > td {
      padding: 1.2rem 0.8rem;
    }

    .table-cover {
      width: 5rem;
      height: 5rem;
    }

    .table-text {
      font-size: 1.3rem;
    }

    .table-actions {
      .ant-btn-link {
        font-size: 1.6rem;
        padding: 0.2rem 0.5rem;
      }
    }
  }

  .detail-page-wrapper {
    top: 0;

    .detail-actions-bar {
      padding: 1.5rem 0;

      .actions-content {
        padding: 0 2rem;
        flex-direction: column;
        align-items: stretch;

        .status-tags {
          justify-content: center;
          flex-wrap: wrap;

          .status-tag {
            font-size: 1.4rem;
            padding: 0.5rem 1.2rem;
          }
        }

        .action-buttons {
          width: 100%;

          .ant-btn {
            flex: 1;
            height: 4rem;
            font-size: 1.5rem;
          }
        }
      }
    }
  }

  .reject-modal-content {
    .reject-tip {
      font-size: 1.4rem;
    }

    .ant-input {
      font-size: 1.3rem;
    }
  }
}
</style>
