<template>
  <div class="upload-work-container">
    <!-- 未显示上传表单时：显示上传按钮和作品列表 -->
    <template v-if="!showUploadForm">
      <!-- 上传按钮区域 -->
      <div class="upload-section">
        <div class="upload-button-wrapper" @click="handleUploadClick">
          <div class="upload-icon">
            <a-icon type="plus-square" />
          </div>
          <div class="upload-text">上传作品</div>
        </div>
      </div>

      <!-- 已上传作品列表 -->
      <div class="works-section">
        <div class="section-header">
          <a-icon type="folder-open" />
          <span class="section-title">已上传作品</span>
        </div>

        <!-- 空状态 -->
        <div v-if="worksList.length === 0" class="empty-state">
          <div class="empty-icon">
            <img src="/bgImg/awards_upload_empty.png" alt="" width="50%">
          </div>
          <div class="empty-text">
            暂时没有上传的作品，点击上方按钮上传第一个作品吧！
          </div>
        </div>

        <!-- 作品列表 -->
        <div v-else class="works-list">
          <div 
            v-for="work in worksList" 
            :key="work.id" 
            class="work-item"
            @click="handleViewWork(work)"
          >
            <div class="work-avatar">
              <img :src="work.url" alt="" height="100%">
            </div>
            <div class="work-info">
              <div class="work-name">{{ work.name }}</div>
              <div class="work-date">{{ work.date }}</div>
            </div>
            <div class="work-status">
              <a-tag :color="getStatusColor(work.status)">
                {{ getStatusText(work.status) }}
              </a-tag>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- 显示上传表单时：使用独立组件 -->
    <UploadWorkForm
      v-else
      :editing-work="editingWork"
      :view-mode="viewMode"
      @back="handleBack"
    />
  </div>
</template>

<script>
import { isLoggedIn, getUserEmail } from "@/utils/auth";
import { listWorks } from "@/api/artwork";
import UploadWorkForm from "@/components/UploadWorkForm.vue";

export default {
  name: "UploadWork",
  components: {
    UploadWorkForm,
  },
  data() {
    return {
      showUploadForm: false, // 是否显示上传表单
      editingWork: null, // 正在编辑的作品
      viewMode: false, // 是否为查看模式
      worksList: [],
      loading: false, // 加载状态
    };
  },
  created() {
    // 检查登录状态，未登录则跳转到 Awards 页面
    if (!isLoggedIn()) {
      this.$router.push('/Awards');
    }
  },
  mounted() {
    // 确保页面可以滚动（修复从登录弹窗跳转过来时body.overflow可能为hidden的问题）
    document.body.style.overflow = '';
    this.loadWorks();
  },
  beforeDestroy() {
  },
  methods: {
    // 加载当前用户的作品列表
    async loadWorks() {
      this.loading = true;
      try {
        const email = getUserEmail();
        if (!email) {
          this.$message.warning("请先登录");
          return;
        }
        
        // 查询当前用户的所有作品（所有状态）
        const res = await listWorks({ email });
        
        // 转换数据格式
        this.worksList = res.map(work => {
          // 获取第一张图片作为缩略图
          const firstImage = work.pics[0] || '/bgImg/awards_upload_empty.png';
          
          // 转换状态：1-待审核, 2-审核通过, 3-审核不通过, 4-已下架
          let status = 'pending';
          if (work.status === 2) status = 'approved';
          else if (work.status === 3) status = 'rejected';
          else if (work.status === 4) status = 'offline';
          
          return {
            id: work.id,
            name: work.title,
            date: work.createTime ? work.createTime.split('T')[0] : '',
            status: status,
            url: firstImage,
            // 保留原始数据，方便查看详情
            originalData: work,
          };
        });
      } catch (error) {
        console.error("加载作品失败:", error);
      } finally {
        this.loading = false;
      }
    },
    // 点击上传按钮
    handleUploadClick() {
      this.showUploadForm = true;
      this.editingWork = null;
      this.viewMode = false;
    },
    // 点击查看作品（按照接口协议格式）
    handleViewWork(work) {
      this.showUploadForm = true;
      const originalData = work?.originalData || {};
      this.editingWork = {
        title: originalData.title || "",
        pics: originalData.pics || [],
        author: originalData.author || "",
        region: originalData.region || "",
        type: originalData.type || "",
        description: originalData.description || "",
        createTime: originalData.createTime || "",
        status: originalData.status || "",
        originalData: originalData // 保留原始数据用于其他用途
      };
      this.viewMode = true;
    },

    // 返回列表
    handleBack() {
      this.showUploadForm = false;
      this.editingWork = null;
      this.viewMode = false;
      // 刷新作品列表
      this.loadWorks();
    },
    // 处理表单提交
    handleSubmit(formData, callback) {
      // TODO: 实现上传逻辑
      console.log("上传表单数据:", formData);
      
      // 模拟上传
      setTimeout(() => {
        callback(true); // 成功
        // callback(false); // 失败
      }, 2000);
    },
    getStatusColor(status) {
      const colorMap = {
        pending: "orange",
        approved: "green",
        rejected: "red",
        offline: "volcano",
      };
      return colorMap[status] || "default";
    },
    getStatusText(status) {
      const textMap = {
        pending: "审核中",
        approved: "通过",
        rejected: "未通过",
        offline: "已下架",
      };
      return textMap[status] || "未知";
    },
  },
};
</script>

<style lang="less" scoped>
.upload-work-container {
  min-height: calc(100vh - 60px);
  background: var(--grey-100, #fefefe);
  overflow-y: auto;
}

// 列表视图样式
.upload-section {
  display: flex;
  justify-content: center;
  padding: 6rem 10rem 0;

  .upload-button-wrapper {
    width: 100%;
    max-width: 60rem;
    height: 12rem;
    background: linear-gradient(135deg, #ffd976 0%, #ffbb55 100%);
    border-radius: 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0px 4px 12px rgba(255, 187, 85, 0.3);

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0px 6px 16px rgba(255, 187, 85, 0.4);
    }

    .upload-icon {
      font-size: 3rem;
      color: var(--grey-600, #2c2b2b);
      margin-bottom: 1rem;
    }

    .upload-text {
      font-size: 2rem;
      font-weight: 600;
      color: var(--grey-600, #2c2b2b);
    }
  }
}

.works-section {
  max-width: 80rem;
  margin: 0 auto;
  padding: 6rem 10rem 8rem;

  .section-header {
    display: flex;
    align-items: center;
    justify-self: center;
    margin-bottom: 3rem;
    padding-bottom: 1.5rem;

    .anticon {
      font-size: 2rem;
      color: var(--PURPLE-800, #6a4df9);
      margin-right: 1rem;
    }

    .section-title {
      font-size: 2rem;
      font-weight: 600;
      color: var(--grey-600, #2c2b2b);
    }
  }

  .empty-state {
    text-align: center;
    padding: 8rem 0;
    border-top: 2px solid var(--PURPLE-BASE, #9ea2ff);

    .empty-icon {
      margin-bottom: 3rem;
      display: flex;
      justify-content: center;

      svg {
        width: 20rem;
        height: 20rem;
      }
    }

    .empty-text {
      font-size: 1.8rem;
      color: var(--grey-400, #959494);
      line-height: 1.6;
    }
  }

  .works-list {
    display: flex;
    flex-direction: column;
    gap: 2rem;

    .work-item {
      display: flex;
      align-items: center;
      padding: 3rem 2.5rem;
      background: white;
      border-radius: 1.2rem;
      box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
      cursor: pointer;

      &:hover {
        box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.12);
        transform: translateY(-2px);
      }

      .work-avatar {
        width: 8rem;
        height: 8rem;
        background: var(--PURPLE-100, #e8e9ff);
        border-radius: 1rem;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 2.5rem;
        overflow: hidden;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .anticon {
          font-size: 3.5rem;
          color: var(--PURPLE-800, #6a4df9);
        }
      }

      .work-info {
        flex: 1;

        .work-name {
          font-size: 1.8rem;
          font-weight: 600;
          color: var(--grey-600, #2c2b2b);
          margin-bottom: 0.8rem;
        }

        .work-date {
          font-size: 1.5rem;
          color: var(--grey-400, #959494);
        }
      }

      .work-status {
        .ant-tag {
          font-size: 1.5rem;
          padding: 0.6rem 1.5rem;
          border-radius: 0.6rem;
        }
      }
    }
  }
}

// 响应式设计 - 平板
@media (max-width: 960px) {
  .upload-section {
    padding: 5rem 5rem 0;

    .upload-button-wrapper {
      height: 10rem;

      .upload-icon {
        font-size: 2.5rem;
      }

      .upload-text {
        font-size: 1.8rem;
      }
    }
  }

  .works-section {
    padding: 5rem 5rem 6rem;
  }
}

// 响应式设计 - 手机
@media (max-width: 768px) {
  .upload-section {
    padding: 3rem 2rem 0;

    .upload-button-wrapper {
      height: 10rem;
      border-radius: 1.2rem;

      .upload-icon {
        font-size: 2.5rem;
        margin-bottom: 0.8rem;
      }

      .upload-text {
        font-size: 1.6rem;
      }
    }
  }

  .works-section {
    padding: 4rem 2rem;

    .section-header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;

      .anticon {
        font-size: 1.6rem;
      }

      .section-title {
        font-size: 1.6rem;
      }
    }

    .empty-state {
      padding: 5rem 0;

      .empty-icon {
        margin-bottom: 2rem;

        svg {
          width: 15rem;
          height: 15rem;
        }
      }

      .empty-text {
        font-size: 1.4rem;
        padding: 0 2rem;
      }
    }

    .works-list {
      gap: 1.5rem;

      .work-item {
        padding: 2rem 1.5rem;
        border-radius: 1rem;

        .work-avatar {
          width: 6.5rem;
          height: 6.5rem;
          margin-right: 1.5rem;
          flex-shrink: 0;

          .anticon {
            font-size: 3rem;
          }
        }

        .work-info {
          flex: 1;
          min-width: 0;

          .work-name {
            font-size: 1.6rem;
            margin-bottom: 0.6rem;
          }

          .work-date {
            font-size: 1.4rem;
          }
        }

        .work-status {
          flex-shrink: 0;
          margin-left: 1rem;

          .ant-tag {
            font-size: 1.3rem;
            padding: 0.5rem 1.2rem;
            margin: 0;
          }
        }
      }
    }
  }
}
</style>
