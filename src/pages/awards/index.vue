<template>
  <a-layout>
    <!-- Banner区域 -->
    <div class="banner">
      <div class="banner-content">
        <h1 class="banner-title">成果墙</h1>
        <p class="banner-description">
          儿童色彩美育课程致力于儿童美育重要的一环，儿童色彩美育课程以建构主义、项目式学习、斯坦纳教育艺术理论等教育学理论作为学理基础，课程主要面向6-12岁儿童，内容涵盖色彩科学、色彩文化、色彩设计等，旨在激发儿童的艺术兴趣，提升儿童对传统文化审美感知，促进儿童的身心健全发展，最终成长为德才兼备的人才。
        </p>
      </div>
    </div>

    <!-- 上传作品按钮 -->
    <div class="upload-section">
      <a-button class="upload-btn" size="large" @click="handleUpload">
        <img src="/bgImg/awards_upload.png" alt="上传" class="upload-icon" />
        上传你的作品
      </a-button>
    </div>

    <!-- 作品展示区域 -->
    <div class="artworks-container">
      <a-spin :spinning="loading" size="large">
        <div class="artworks-grid">
          <div
            v-for="artwork in artworks"
            :key="artwork.id"
            class="artwork-card"
            @click="showArtworkDetail(artwork)"
          >
            <div class="artwork-image">
              <template v-if="artwork.images && artwork.images.length > 1">
                <transition-group name="fade-slide" tag="div" class="image-slider">
                  <img 
                    v-for="(image, index) in artwork.images" 
                    :key="index"
                    v-show="artwork.currentImageIndex === index"
                    :src="image" 
                    :alt="artwork.title" 
                  />
                </transition-group>
              </template>
              <img v-else :src="artwork.images[0]" :alt="artwork.title" />
            </div>
            <div class="artwork-info">
              <h3 class="artwork-title">{{ artwork.title }}</h3>
              <p class="artwork-author">{{ artwork.author }}</p>
              <p class="artwork-author">作品介绍：</p>
              <p class="artwork-description">{{ artwork.description }}</p>
              <p class="artwork-time">{{ formatDate(artwork.createTime) }}</p>
            </div>
          </div>
        </div>
      </a-spin>
    </div>

    <!-- 回到顶部按钮 -->
    <transition name="fade">
      <div v-show="showBackTop" class="back-to-top" @click="scrollToTop">
        <a-icon type="arrow-up" />
      </div>
    </transition>

    <!-- 登录认证流程 -->
    <AuthFlow 
      :visible="authModalVisible" 
      @update:visible="authModalVisible = $event"
      @close="handleAuthClose" 
      @login-success="handleLoginSuccess"
      @go-to-upload="handleGoToUpload"
    />

    <!-- 作品详情弹窗 -->
    <a-modal
      v-model="detailVisible"
      :footer="null"
      :width="detailModalWidth"
      centered
      class="artwork-detail-modal"
      :bodyStyle="{ padding: 0, maxHeight: '85vh', overflowY: 'auto' }"
    >
      <div class="artwork-detail" v-if="currentArtwork">
        <!-- 作品信息 -->
        <div class="detail-info">
          <h2>{{ currentArtwork.title }}</h2>
          <div class="info-grid">
            <div class="info-item">
              <span class="label">创作者</span>
              <span class="value">{{ currentArtwork.author }}</span>
            </div>
            <div class="info-item" v-if="currentArtwork.email">
              <span class="label">邮箱</span>
              <span class="value">{{ currentArtwork.email }}</span>
            </div>
            <div class="info-item" v-if="currentArtwork.region">
              <span class="label">地区</span>
              <span class="value">{{ currentArtwork.region }}</span>
            </div>
            <div class="info-item">
              <span class="label">创作时间</span>
              <span class="value">{{ formatDate(currentArtwork.createTime) }}</span>
            </div>
            <div class="info-item full-width" v-if="currentArtwork.mediaType">
              <span class="label">作品类型</span>
              <span class="value">{{ currentArtwork.mediaType }}</span>
            </div>
          </div>
          <div class="info-description" v-if="currentArtwork.description">
            <div class="label">作品介绍</div>
            <p class="value">{{ currentArtwork.description }}</p>
          </div>
        </div>
        <!-- 图片展示 -->
        <div
          class="detail-images"
          v-if="currentArtwork.images && currentArtwork.images.length > 0"
        >
          <div class="images-grid">
            <div
              v-for="(image, index) in currentArtwork.images"
              :key="index"
              class="image-item"
            >
              <div class="image-wrapper">
                <img 
                  :src="image" 
                  :alt="currentArtwork.title"
                  @load="handleImageLoad"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </a-modal>
  </a-layout>
</template>

<script>
import { listWorks } from "../../api/artwork";
import AuthFlow from "@/components/AuthFlow.vue";

export default {
  name: "AwardsPage",
  components: {
    AuthFlow,
  },
  data() {
    return {
      loading: false,
      artworks: [],
      detailVisible: false,
      currentArtwork: null,
      windowWidth: window.innerWidth,
      authModalVisible: false,
      showBackTop: false, // 是否显示回到顶部按钮
      imageTimers: {} // 存储每个作品的轮播定时器
    };
  },
  computed: {
    modalWidth() {
      if (this.windowWidth <= 768) {
        return "90%";
      } else if (this.windowWidth <= 1024) {
        return "70%";
      } else {
        return "60%";
      }
    },
    detailModalWidth() {
      if (this.windowWidth <= 768) {
        return "95%";
      } else if (this.windowWidth <= 1024) {
        return "80%";
      } else {
        return "900px";
      }
    },
  },
  mounted() {
    // 确保页面可以滚动（修复从登录弹窗跳转过来时body.overflow可能为hidden的问题）
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
    this.loadArtworks();
    window.addEventListener("resize", this.handleResize);
    window.addEventListener("scroll", this.handleScroll);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("scroll", this.handleScroll);
    // 清除所有定时器
    Object.values(this.imageTimers).forEach(timer => clearInterval(timer));
  },
  methods: {
    // 加载作品列表
    async loadArtworks() {
      this.loading = true;
      try {
        // 只加载审核通过的作品（status=2）
        const res = await listWorks({ email: '', status: [2] });
          // 为每个作品添加当前图片索引，并将pics字段转换为images数组
          this.artworks = res.map(artwork => ({
            ...artwork,
            images: artwork.pics || ['/bgImg/awards_upload_empty.png'],
            currentImageIndex: 0
          }));
          // 启动自动轮播
          this.$nextTick(() => {
            this.startAutoPlay();
          });
      } catch (error) {
        console.error("加载作品失败:", error);
      } finally {
        this.loading = false;
      }
    },

    // 启动自动轮播
    startAutoPlay() {
      this.artworks.forEach((artwork, artworkIndex) => {
        if (artwork.images && artwork.images.length > 1) {
          // 为每个有多张图片的作品创建定时器
          this.imageTimers[artwork.id] = setInterval(() => {
            const nextIndex = (artwork.currentImageIndex + 1) % artwork.images.length;
            this.$set(this.artworks[artworkIndex], 'currentImageIndex', nextIndex);
          }, 3000); // 每3秒切换一次
        }
      });
    },

    // 显示作品详情
    showArtworkDetail(artwork) {
      this.currentArtwork = artwork;
      this.detailVisible = true;
    },

    // 处理图片点击事件
    handleImageClick(imageUrl) {
      // 创建图片预览弹窗
      this.$info({
        title: '图片预览',
        width: '80%',
        centered: true,
        maskClosable: true,
        content: h => h('div', {
          style: {
            textAlign: 'center',
            padding: '20px'
          }
        }, [
          h('img', {
            attrs: {
              src: imageUrl,
              alt: '作品图片预览'
            },
            style: {
              maxWidth: '100%',
              maxHeight: '70vh',
              objectFit: 'contain'
            }
          })
        ])
      });
    },

    // 处理图片加载
    handleImageLoad(e) {
      // 图片加载完成后的处理
      const img = e.target;
      const container = img.parentElement;
      
      // 根据图片宽高比调整显示方式
      const aspectRatio = img.naturalWidth / img.naturalHeight;
      
      if (aspectRatio > 1.5) {
        // 横向图片
        container.classList.add('landscape');
      } else if (aspectRatio < 0.75) {
        // 纵向图片
        container.classList.add('portrait');
      } else {
        // 接近正方形
        container.classList.add('square');
      }
    },

    // 处理上传按钮点击
    handleUpload() {
      // 检查是否登录（会话存储，关闭浏览器后自动清除）
      const { isLoggedIn } = require('@/utils/auth');
      if (!isLoggedIn()) {
        // 未登录，显示登录弹窗
        this.authModalVisible = true;
      } else {
        // 已登录，跳转到上传页面
        this.$router.push('/upload-work');
      }
    },

    // 处理登录弹窗关闭
    handleAuthClose() {
      this.authModalVisible = false;
    },

    // 处理登录成功
    handleLoginSuccess() {
      this.authModalVisible = false;
    },

    // 处理跳转到上传页面
    handleGoToUpload() {
      this.authModalVisible = false;
      // TODO: 跳转到上传页面
      this.$message.info("上传功能开发中...");
    },

    // 处理窗口大小变化
    handleResize() {
      this.windowWidth = window.innerWidth;
    },

    // 处理滚动事件
    handleScroll() {
      // 当滚动超过300px时显示回到顶部按钮
      this.showBackTop = window.pageYOffset > 300;
    },

    // 回到顶部
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: "smooth", // 平滑滚动
      });
    },

    // 格式化日期，只显示日期部分
    formatDate(dateString) {
      if (!dateString) return '';
      // 如果是ISO格式的时间戳，提取日期部分
      return dateString.split('T')[0];
    },
  },
};
</script>

<style lang="less" scoped>
// Banner区域
.banner {
  width: 100%;
  height: 30rem;
  background: url("../../../public/bgImg/awards_banner.webp") white top / cover
    no-repeat;
  display: flex;
  align-items: center;

  .banner-content {
    width: 70vw;
    margin-left: 8.33%;
  }

  .banner-title {
    color: #fefefe;
    font-family: TsangerFeiBai;
    font-size: 5.33331rem;
    font-weight: 400;
    line-height: 100%;
    margin-bottom: 2.25rem;
  }

  .banner-description {
    color: #fefefe;
    font-family: "Alibaba PuHuiTi 2.0";
    font-size: 1.33331rem;
    font-weight: 400;
    line-height: 150%;
  }
}

// 上传按钮区域
.upload-section {
  background: #fffcf2;
  padding: 4rem 0;
  display: flex;
  justify-content: center;
  align-items: center;

  .upload-btn {
    height: 6rem;
    padding: 0 3rem;
    border-radius: 4rem;
    background: #FFC632;
    border: none;
    font-size: 1.5rem;
    font-weight: 600;
    color: black;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      background: #ff6600;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(255, 153, 0, 0.3);
    }

    .anticon {
      font-size: 1.8rem;
    }

    .upload-icon {
      width: 2rem;
      height: 2rem;
      margin-right: 0.5rem;
      object-fit: contain;
    }
  }
}

// 作品展示区域
.artworks-container {
  background: #fffcf2;
  padding: 2rem 6rem 6rem;
  min-height: 50vh;

  .artworks-grid {
    display: grid;
    gap: 4rem;
    margin-bottom: 4rem;
    justify-content: center;
  }

  .artwork-card {
    background: #ffffff;
    border-radius: 1rem;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0px 1.7px 1.4px 0px rgba(31, 31, 31, 0.02),
      0px 4.5px 3.5px 0px rgba(31, 31, 31, 0.03),
      0px 8px 7px 0px rgba(31, 31, 31, 0.04);

    &:hover {
      transform: translateY(-8px);
      box-shadow: 0px 8px 16px rgba(31, 31, 31, 0.1);
    }

    .artwork-image {
      width: 100%;
      position: relative;
      overflow: hidden;
      background: #f5f5f5;

      .image-slider {
        position: relative;
        width: 100%;
        height: 100%;
      }

      img {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    // 图片切换动画
    .fade-slide-enter-active,
    .fade-slide-leave-active {
      transition: opacity 0.8s ease;
    }

    .fade-slide-enter,
    .fade-slide-leave-to {
      opacity: 0;
    }

    .artwork-info {
      padding: 2.4rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .artwork-title {
        color: #2c2b2b;
        font-size: 1.5rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .artwork-author {
        color: #2c2b2b;
        font-size: 1.2rem;
        font-weight: 500;
        margin-bottom: 0.5rem;
      }

      .artwork-description {
        color: #666;
        font-size: 1rem;
        line-height: 1.5;
        margin-bottom: 0.5rem;
        overflow: hidden;
        text-overflow: ellipsis;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .artwork-time {
        color: #999;
        font-size: 1rem;
      }
    }
  }
}

// 回到顶部按钮
.back-to-top {
  position: fixed;
  right: 3rem;
  bottom: 3rem;
  width: 5rem;
  height: 5rem;
  background: #FFEFD8B2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s;
  z-index: 999;

  &:hover {
    background: #ff6600;
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
  }

  .anticon {
    font-size: 3rem;
    color: #FF9900;
  }
}

// 淡入淡出动画
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

// 作品详情弹窗
.artwork-detail-modal {
  /deep/ .ant-modal-body {
    padding: 0;
  }

  /deep/ .ant-modal-close {
    top: 1rem;
    right: 1rem;
    
    .ant-modal-close-x {
      width: 4rem;
      height: 4rem;
      line-height: 4rem;
      font-size: 2rem;
      color: #fff;
      background: rgba(0, 0, 0, 0.5);
      border-radius: 50%;
      transition: all 0.3s;

      &:hover {
        background: rgba(0, 0, 0, 0.7);
        transform: rotate(90deg);
      }
    }
  }

    .artwork-detail {
      .detail-images {
        position: relative;
        width: 100%;
        padding: 2rem;

        .images-grid {
          display: flex;
          flex-direction: column;
          gap: 2rem;

          .image-item {
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f5f5f5;
            border-radius: 0.5rem;
            overflow: hidden;
            transition: all 0.3s ease;
            
            .image-wrapper {
              width: 100%;
              display: flex;
              align-items: center;
              justify-content: center;
              padding: 1rem;

              img {
                max-width: 100%;
                max-height: 60vh;
                width: auto;
                height: auto;
                object-fit: contain;
                display: block;
              }

              // 横向图片
              &.landscape img {
                width: 100%;
                height: auto;
              }

              // 纵向图片
              &.portrait img {
                width: auto;
                height: 100%;
                max-height: 60vh;
              }

              // 正方形图片
              &.square img {
                width: auto;
                height: auto;
                max-width: 100%;
                max-height: 60vh;
              }
            }
          }
        }
      }

    .detail-info {
      padding: 3rem;
      background: #fff;

      h2 {
        color: #2c2b2b;
        font-size: 2.4rem;
        font-weight: 600;
        margin-bottom: 2.5rem;
        line-height: 1.4;
      }

      .info-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 2rem 3rem;
        margin-bottom: 2.5rem;

        .info-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;

          &.full-width {
            grid-column: 1 / -1;
          }

          .label {
            color: #999;
            font-size: 1.3rem;
            font-weight: 500;
          }

          .value {
            color: #2c2b2b;
            font-size: 1.5rem;
            font-weight: 400;
          }
        }
      }

      .info-description {
        padding-top: 2rem;
        border-top: 1px solid #f0f0f0;

        .label {
          color: #999;
          font-size: 1.3rem;
          font-weight: 500;
          margin-bottom: 1rem;
          display: block;
        }

        .value {
          color: #2c2b2b;
          font-size: 1.5rem;
          line-height: 1.8;
          text-align: justify;
          white-space: pre-wrap;
          word-break: break-word;
        }
      }
    }
  }
}

// 超大屏幕适配 (>1800px) - 使用固定宽度
@media (min-width: 1801px) {
  .artworks-container {
    .artworks-grid {
      grid-template-columns: repeat(3, 554px); /* 固定宽度 */
      gap: 4rem;
    }

    .artwork-card {
      width: 554px;
      height: 755px;

      .artwork-image {
        height: 554px;
      }

      .artwork-info {
        height: 201px;
      }
    }
  }
}

// 大屏幕适配 (1024px - 1800px) - 屏幕不够宽时使用自适应
@media (max-width: 1800px) and (min-width: 1025px) {
  .artworks-container {
    .artworks-grid {
      grid-template-columns: repeat(3, 1fr); /* 3列自适应 */
      gap: 3rem;
      padding: 0 2rem;
    }

    .artwork-card {
      width: 100%;
      height: auto;

      .artwork-image {
        position: relative; /* 添加相对定位 */
        height: auto;
        padding-bottom: 100%; /* 保持正方形 */

        .image-slider {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .artwork-info {
        height: auto;
      }
    }
  }
}

// 平板适配 (768px - 1024px)
@media (max-width: 1024px) and (min-width: 768px) {
  .banner {
    height: 35rem;

    .banner-content {
      width: 70vw;
    }

    .banner-title {
      font-size: 6rem;
    }

    .banner-description {
      font-size: 1.5rem;
    }
  }

  .artworks-container {
    padding: 2rem 2rem 6rem;

    .artworks-grid {
      grid-template-columns: repeat(3, 1fr); /* 保持3列 */
      gap: 2rem; /* 减小间距 */
    }

    .artwork-card {
      width: 100%; /* 自适应宽度 */
      height: auto; /* 自适应高度 */

      .artwork-image {
        position: relative; /* 添加相对定位 */
        height: auto;
        padding-bottom: 100%; /* 正方形 */

        .image-slider {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .artwork-info {
        height: auto; /* 自适应高度 */
        padding: 1.5rem; /* 减小内边距 */

        .artwork-title {
          font-size: 1.3rem;
        }

        .artwork-author {
          font-size: 1.1rem;
        }

        .artwork-description {
          font-size: 0.95rem;
        }

        .artwork-time {
          font-size: 0.9rem;
        }
      }
    }
  }

  .artwork-detail-modal {
    .artwork-detail {
      .detail-images {
        .carousel-item {
          min-height: 35rem;
          max-height: 60vh;

          .image-wrapper {
            padding: 1.5rem;

            img {
              max-height: 60vh;
            }
          }
        }

        .image-counter {
          top: 1.5rem;
          right: 1.5rem;
          font-size: 1.3rem;
          padding: 0.4rem 1.2rem;
        }
      }

      .detail-info {
        padding: 2.5rem;

        h2 {
          font-size: 2.2rem;
          margin-bottom: 2rem;
        }

        .info-grid {
          gap: 1.5rem 2.5rem;
          margin-bottom: 2rem;

          .info-item {
            .label {
              font-size: 1.2rem;
            }

            .value {
              font-size: 1.4rem;
            }
          }
        }

        .info-description {
          padding-top: 1.5rem;

          .label {
            font-size: 1.2rem;
          }

          .value {
            font-size: 1.4rem;
          }
        }
      }
    }
  }
}

// 手机适配 (<768px)
@media (max-width: 768px) {
  // 回到顶部按钮 - 手机端
  .back-to-top {
    right: 2rem;
    bottom: 2rem;
    width: 6rem;
    height: 6rem;

    .anticon {
      font-size: 2.5rem;
    }
  }

  .banner {
    height: 50rem;

    .banner-content {
      width: 85vw;
    }

    .banner-title {
      font-size: 8rem;
      margin-bottom: 3rem;
    }

    .banner-description {
      font-size: 2rem;
      line-height: 160%;
    }
  }

  .upload-section {
    padding: 6rem 0;

    .upload-btn {
      height: 6rem;
      padding: 0 6rem;
      font-size: 2.5rem;
      border-radius: 3rem;

      .anticon {
        font-size: 3rem;
      }

      .upload-icon {
        width: 3rem;
        height: 3rem;
        margin-right: 1rem;
      }
    }
  }

  .artworks-container {
    padding: 4rem 1.5rem 8rem; /* 减小左右内边距 */

    .artworks-grid {
      grid-template-columns: repeat(3, 1fr); /* 保持3列 */
      gap: 1.5rem; /* 减小间距 */
    }

    .artwork-card {
      width: 100%; /* 自适应宽度 */
      height: auto; /* 自适应高度 */

      .artwork-image {
        position: relative; /* 添加相对定位 */
        height: auto;
        padding-bottom: 100%; /* 正方形 */

        .image-slider {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .artwork-info {
        height: auto; /* 自适应高度 */
        padding: 1rem; /* 减小内边距 */

        .artwork-title {
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
        }

        .artwork-author {
          font-size: 1.2rem;
          margin-bottom: 0.3rem;
        }

        .artwork-description {
          font-size: 1rem;
          margin-bottom: 0.3rem;
          -webkit-line-clamp: 1; /* 只显示1行 */
        }

        .artwork-time {
          font-size: 0.9rem;
        }
      }
    }
  }

  .artwork-detail-modal {
    /deep/ .ant-modal-close {
      top: 0.5rem;
      right: 0.5rem;

      .ant-modal-close-x {
        width: 5rem;
        height: 5rem;
        line-height: 5rem;
        font-size: 2.5rem;
      }
    }

    .artwork-detail {
      .detail-images {
        .carousel-item {
          min-height: 30rem;
          max-height: 50vh;

          .image-wrapper {
            padding: 1rem;

            img {
              max-height: 50vh;
            }
          }
        }

        .image-counter {
          top: 1rem;
          right: 1rem;
          font-size: 1.8rem;
          padding: 0.8rem 1.5rem;
        }

        /deep/ .ant-carousel .slick-dots {
          bottom: 1.5rem;

          li {
            button {
              height: 0.5rem;
            }

            &.slick-active button {
              width: 3rem;
            }
          }
        }
      }

      .detail-info {
        padding: 3rem 2rem;

        h2 {
          font-size: 3rem;
          margin-bottom: 2.5rem;
        }

        .info-grid {
          grid-template-columns: 1fr; /* 单列布局 */
          gap: 2rem;
          margin-bottom: 2.5rem;

          .info-item {
            gap: 0.8rem;

            .label {
              font-size: 1.8rem;
            }

            .value {
              font-size: 2rem;
            }
          }
        }

        .info-description {
          padding-top: 2rem;

          .label {
            font-size: 1.8rem;
            margin-bottom: 1.2rem;
          }

          .value {
            font-size: 2rem;
            line-height: 2;
          }
        }
      }
    }
  }
}
</style>
