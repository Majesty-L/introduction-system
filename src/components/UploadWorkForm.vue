<template>
  <div class="upload-form-page">
    <div class="upload-form-wrapper">
      <!-- 返回按钮 -->
      <div class="back-button" @click="handleBack">
        <a-icon type="left" />
        <span>返回</span>
      </div>

      <!-- 上传表单内容 -->
      <div class="upload-form-content">
        <!-- 作品状态和时间（编辑模式） -->
        <div v-if="editingWork" class="work-status-info">
          <div class="status-item">
            <span class="label">作品状态：</span>
            <a-tag :color="getStatusColor(editingWork.status)">
              {{ getStatusText(editingWork.status) }}
            </a-tag>
          </div>
          <div class="status-item">
            <a-icon type="clock-circle" />
            <span class="time">上传时间：{{ formatDate(editingWork.createTime) }}</span>
          </div>
        </div>

        <!-- 审核不通过原因（如果有） -->
        <div v-if="editingWork && (editingWork.status === 'rejected' || editingWork.status === 3) && (editingWork.rejectReason || (editingWork.originalData && editingWork.originalData.rejectReason))" class="reject-reason-box">
          <div class="reject-reason-header">
            <a-icon type="exclamation-circle" />
            <span>审核不通过原因</span>
          </div>
          <div class="reject-reason-content">
            {{ editingWork.rejectReason || (editingWork.originalData && editingWork.originalData.rejectReason) }}
          </div>
        </div>

        <!-- 上传提示（新建模式） -->
        <div v-else class="upload-tip">
          上传你的作品（2-3张）
        </div>

        <!-- 拍摄说明（新建模式） -->
        <div v-if="!editingWork" class="upload-guide">
          <p class="upload-guide-text">请按照下方标准示意图拍摄并上传作品，保证画面完整、平整、清晰、端正。提交前请确认：无褶皱、无阴影、不倾斜、不裁切。规范上传有助于更好地展示与评审，感谢你的认真配合！</p>
          <div class="upload-guide-images">
            <img src="/awards/temp1.png" alt="示意图1" />
            <img src="/awards/temp2.png" alt="示意图2" />
            <img src="/awards/temp3.png" alt="示意图3" />
            <img src="/awards/temp4.png" alt="示意图4" />
          </div>
        </div>

        <!-- 图片预览弹窗 -->
        <a-modal
          v-model="previewVisible"
          :footer="null"
          :width="800"
          centered
        >
          <img :src="previewImageUrl" style="width: 100%" alt="" />
        </a-modal>

        <!-- 图片上传区域 -->
        <div class="image-upload-section">
          <!-- 查看模式：只显示已上传的图片 -->
          <template v-if="viewMode">
            <div 
              v-for="(image, index) in uploadImages.filter(img => img !== null)" 
              :key="index" 
              class="image-upload-item"
            >
              <div class="image-preview image-preview--viewable" @click="previewImage(image)">
                <img :src="image" alt="" />
                <div class="image-view-mask">
                  <a-icon type="eye" />
                </div>
              </div>
            </div>
          </template>
          
          <!-- 上传模式：始终显示3个上传框 -->
          <template v-else>
            <div 
              v-for="(image, index) in uploadImages" 
              :key="index" 
              class="image-upload-item"
            >
              <div v-if="image" class="image-preview">
                <img :src="image" alt="" />
                <div class="image-actions">
                  <a-icon type="delete" @click.stop="removeImage(index)" />
                </div>
              </div>
              <div v-else class="image-placeholder" @click.stop="triggerImageUpload(index)">
                <a-icon type="plus" />
                <div class="placeholder-text">点击上传图片</div>
              </div>
              <input 
                :ref="`imageInput${index}`"
                type="file" 
                accept="image/*" 
                style="display: none"
                @change="handleImageChange($event, index)"
              />
            </div>
          </template>
        </div>

        <!-- 表单字段 -->
        <a-form-model
          ref="uploadForm"
          :model="form"
          :rules="formRules"
          class="upload-form"
        >
          <a-form-model-item label="作品名称" prop="title">
            <a-input 
              v-model="form.title" 
              placeholder="请输入作品名称" 
              size="large"
              :disabled="viewMode"
            />
          </a-form-model-item>

          <a-form-model-item label="作者" prop="author">
            <a-input 
              v-model="form.author" 
              placeholder="请输入作者姓名" 
              size="large"
              :disabled="viewMode"
            />
          </a-form-model-item>

          <a-form-model-item label="地区" prop="region">
            <a-cascader
              v-model="regionValue"
              :options="regionOptions"
              placeholder="请选择省市"
              size="large"
              :disabled="viewMode"
              @change="handleRegionChange"
              :show-search="{ filter: regionFilter }"
            />
          </a-form-model-item>

          <a-form-model-item label="作品类型" prop="type">
            <a-input 
              v-model="form.type" 
              placeholder="请输入作品类型" 
              size="large"
              :disabled="viewMode"
            />
          </a-form-model-item>

          <a-form-model-item label="作品简介/创作说明（必填，10字即可）" prop="description">
            <a-textarea
              v-model="form.description"
              placeholder="请输入作品简介或创作说明"
              :rows="4"
              size="large"
              :disabled="viewMode"
            />
          </a-form-model-item>

          <!-- 声明复选框（仅非查看模式） -->
          <a-form-model-item v-if="!viewMode" prop="agreement">
            <a-checkbox v-model="form.agreement">
              我保证该作品属于创作者原创作品，不涉及他人版权
            </a-checkbox>
          </a-form-model-item>

          <!-- 上传按钮（仅非查看模式） -->
          <div v-if="!viewMode" class="submit-button-wrapper">
            <a-button 
              type="primary" 
              size="large" 
              class="submit-button"
              @click.stop="handleSubmit"
              :loading="uploading"
            >
              {{ editingWork ? '更新' : '上传' }}
            </a-button>
          </div>
        </a-form-model>
      </div>
    </div>
  </div>
</template>

<script>
import { uploadImage, uploadWork } from '@/api/artwork';
import { getLoginInfo } from '@/utils/auth';
import { provinceAndCityData } from 'element-china-area-data';

export default {
  name: 'UploadWorkForm',
  props: {
    // 编辑的作品数据
    editingWork: {
      type: Object,
      default: null,
    },
    // 是否为查看模式
    viewMode: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      uploading: false,
      previewVisible: false,
      previewImageUrl: '',
      uploadImages: [null, null, null], // 最多3张图片
      regionValue: [], // 省市级联选中值
      regionOptions: [], // 省市级联数据，从库中获取
      form: {
        name: "",
        author: "",
        region: "",
        type: "",
        description: "",
        agreement: false,
      },
      formRules: {
        title: [
          { required: true, message: "请输入作品名称", trigger: "blur" },
          {
            min: 2,
            max: 50,
            message: "作品名称长度在 2 到 50 个字符",
            trigger: "blur",
          },
        ],
        author: [
          { required: true, message: "请输入作者姓名", trigger: "blur" },
        ],
        region: [
          { required: true, message: "请输入地区", trigger: "blur" },
        ],
        type: [
          { required: true, message: "请输入作品类型", trigger: "blur" },
        ],
        description: [
          { required: true, message: "请输入作品简介或创作说明", trigger: "blur" },
        ],
        agreement: [
          { 
            validator: (rule, value, callback) => {
              if (!value) {
                callback(new Error('请勾选声明'));
              } else {
                callback();
              }
            },
            trigger: "change" 
          },
        ],
      },
    };
  },
  created() {
    // 初始化省市数据
    this.initRegionData();
  },
  watch: {
    editingWork: {
      handler(newVal) {
        if (newVal) {
          this.loadWorkData(newVal);
        } else {
          this.resetForm();
        }
      },
      immediate: true,
    },
  },
  methods: {
    // 预览图片
    previewImage(url) {
      this.previewImageUrl = url;
      this.previewVisible = true;
    },
    // 初始化省市数据
    initRegionData() {
      // 将 element-china-area-data 的数据格式转换为 Ant Design Cascader 需要的格式
      this.regionOptions = provinceAndCityData.map(province => ({
        value: province.label,
        label: province.label,
        children: province.children ? province.children.map(city => ({
          value: city.label,
          label: city.label,
        })) : [],
      }));
    },
    // 格式化时间，只显示日期部分
    formatDate(dateString) {
      if (!dateString) return '';
      // 处理ISO格式时间字符串，只返回日期部分
      return dateString.split('T')[0];
    },
    // 加载作品数据（编辑模式）- 按照接口协议格式
    loadWorkData(work) {
      console.log('加载作品数据:', work);
      
      // 按照接口协议格式处理数据
      this.form = {
        title: work.title || work.name || "",
        author: work.author || "",
        region: work.region || "",
        type: work.type || "",
        description: work.description || "",
        agreement: false,
      };
      
      // 解析地区字符串为级联选择器的值
      if (work.region) {
        const regionParts = work.region.split('-');
        if (regionParts.length >= 2) {
          this.regionValue = [regionParts[0], regionParts[1]];
        } else {
          this.regionValue = [];
        }
      } else {
        this.regionValue = [];
      }
      
      // 加载作品图片 - 优先使用pics字段（接口协议），兼容images字段
      const images = work.pics || work.images || [];
      this.uploadImages = [null, null, null]; // 重置图片数组
      images.forEach((img, index) => {
        if (index < 3 && img) {
          this.$set(this.uploadImages, index, img);
        }
      });
    },
    // 处理地区选择变化
    handleRegionChange(value) {
      if (value && value.length === 2) {
        this.form.region = value.join('-');
      } else {
        this.form.region = '';
      }
    },
    // 地区搜索过滤
    regionFilter(inputValue, path) {
      return path.some(option => option.label.toLowerCase().indexOf(inputValue.toLowerCase()) > -1);
    },
    // 返回
    handleBack() {
      // 检查是否有未保存的更改
      const hasUnsavedImages = this.uploadImages.some(img => img !== null);
      const hasFormData = this.form.title || this.form.author || this.form.region || 
                          this.form.type || this.form.description;
      
      // 如果有未保存的内容且不是查看模式且不是编辑模式，提示用户
      if (!this.viewMode && !this.editingWork && (hasUnsavedImages || hasFormData)) {
        this.$confirm({
          title: '确认返回',
          content: '您有未保存的内容，确定要返回吗？',
          okText: '确定',
          cancelText: '取消',
          onOk: () => {
            this.resetForm();
            this.$emit('back');
          },
        });
      } else {
        this.resetForm();
        this.$emit('back');
      }
    },
    // 触发图片上传
    triggerImageUpload(index) {
      const input = this.$refs[`imageInput${index}`];
      if (input && input[0]) {
        input[0].click();
      }
    },
    // 处理图片选择
    async handleImageChange(event, index) {
      const file = event.target.files[0];
      if (file) {
        // 验证文件类型
        if (!file.type.startsWith('image/')) {
          this.$message.error('请选择图片文件');
          return;
        }
        // 验证文件大小（500KB ~ 5MB）
        const minSize = 500 * 1024; // 500KB
        const maxSize = 5 * 1024 * 1024; // 5MB
        
        if (file.size < minSize) {
          this.$message.error('图片大小不能小于500KB');
          return;
        }
        if (file.size > maxSize) {
          this.$message.error('图片大小不能超过5MB');
          return;
        }
        
        // 显示上传中提示
        const loadingMessage = this.$message.loading('图片上传中...', 0);
        
        try {
          // 调用上传接口
          let imageUrl = await uploadImage(file);
          
          console.log('图片上传成功，返回URL:', imageUrl);
          
          // 如果URL包含中文字符，需要对文件名部分进行编码
          if (imageUrl && /[\u4e00-\u9fa5]/.test(imageUrl)) {
            // 分离URL的基础路径和文件名
            const lastSlashIndex = imageUrl.lastIndexOf('/');
            const basePath = imageUrl.substring(0, lastSlashIndex + 1);
            const fileName = imageUrl.substring(lastSlashIndex + 1);
            // 对文件名进行编码
            const encodedFileName = encodeURIComponent(fileName);
            imageUrl = basePath + encodedFileName;
            console.log('编码后的URL:', imageUrl);
          }
          
          // 保存返回的图片路径
          this.$set(this.uploadImages, index, imageUrl);
          
          loadingMessage();
          this.$message.success('图片上传成功！');
        } catch (error) {
          loadingMessage();
          // axios已统一处理错误提示
          console.error('图片上传失败:', error);
        }
      }
    },
    // 移除图片
    removeImage(index) {
      this.$set(this.uploadImages, index, null);
    },
    // 提交表单
    handleSubmit() {
      // 验证至少上传2张图片
      const uploadedCount = this.uploadImages.filter(img => img !== null).length;
      if (uploadedCount < 2) {
        this.$message.error('请至少上传2张图片');
        return;
      }
      
      this.$refs.uploadForm.validate(async (valid) => {
        if (valid) {
          this.uploading = true;
          
          try {
            // 获取当前用户信息
            const userInfo = getLoginInfo();
            if (!userInfo || !userInfo.email) {
              this.$message.error('请先登录');
              this.uploading = false;
              return;
            }
            
            // 准备提交数据
            const submitData = {
              title: this.form.title,
              pics: this.uploadImages.filter(img => img !== null),
              author: this.form.author,
              email: userInfo.email,
              region: this.form.region,
              type: this.form.type,
              description: this.form.description,
            };
            
            // 调用上传作品接口
            await uploadWork(submitData);
            
            this.uploading = false;
            this.$message.success(this.editingWork ? "作品更新成功！" : "作品上传成功！");
            this.resetForm();
            this.$emit('back');
          } catch (error) {
            this.uploading = false;
            // axios已统一处理错误提示
            console.error('作品上传失败:', error);
          }
        }
      });
    },
    // 重置表单
    resetForm() {
      if (this.$refs.uploadForm) {
        this.$refs.uploadForm.resetFields();
      }
      this.uploadImages = [null, null, null];
      this.regionValue = [];
      this.form = {
        title: "",
        author: "",
        region: "",
        type: "",
        description: "",
        agreement: false,
      };
    },
    // 获取状态颜色
    getStatusColor(status) {
      const colorMap = {
        pending: "orange",
        approved: "green",
        rejected: "red",
        offline: "volcano",
        1: "orange",      // 待审核
        2: "green",       // 审核通过
        3: "red",         // 审核不通过
        4: "volcano",     // 已下架
      };
      return colorMap[status] || "default";
    },
    // 获取状态文本
    getStatusText(status) {
      const textMap = {
        pending: "审核中",
        approved: "审核通过",
        rejected: "审核不通过",
        offline: "已下架",
        1: "待审核",
        2: "审核通过",
        3: "审核不通过",
        4: "已下架",
      };
      return textMap[status] || "未知";
    },
  },
};
</script>

<style lang="less" scoped>
.upload-form-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%);
  padding: 4rem 2rem;

  .upload-form-wrapper {
    width: 100%;
    max-width: 65rem;
    background: white;
    border-radius: 2rem;
    box-shadow: 0px 8px 24px rgba(0, 0, 0, 0.08);
    padding: 4rem;
    position: relative;
    margin: 0 auto;

    .back-button {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.6rem;
      color: var(--grey-600, #2c2b2b);
      cursor: pointer;
      margin-bottom: 3rem;
      transition: all 0.3s;

      &:hover {
        color: var(--PURPLE-800, #6a4df9);
      }

      .anticon {
        font-size: 1.8rem;
      }
    }

    .upload-form-content {
      // 作品状态信息
      .work-status-info {
        display: flex;
        align-items: center;
        gap: 3rem;
        margin-bottom: 3rem;
        padding: 2rem;
        background: var(--grey-50, #f9f9f9);
        border-radius: 1rem;

        .status-item {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          font-size: 1.5rem;

          .label {
            color: var(--grey-500, #666);
            font-weight: 500;
          }

          .time {
            color: var(--grey-600, #2c2b2b);
          }

          .anticon {
            color: var(--PURPLE-800, #6a4df9);
            font-size: 1.6rem;
          }
        }
      }

      // 审核不通过原因框
      .reject-reason-box {
        margin-bottom: 3rem;
        padding: 2rem;
        background: #fff2f0;
        border: 1px solid #ffccc7;
        border-radius: 1rem;

        .reject-reason-header {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          margin-bottom: 1rem;
          font-size: 1.6rem;
          font-weight: 600;
          color: #cf1322;

          .anticon {
            font-size: 1.8rem;
          }
        }

        .reject-reason-content {
          font-size: 1.5rem;
          color: #595959;
          line-height: 1.6;
          padding-left: 2.6rem;
        }
      }

      // 上传提示
      .upload-tip {
        font-size: 1.8rem;
        font-weight: 600;
        color: var(--grey-600, #2c2b2b);
        margin-bottom: 3rem;
        text-align: left;
      }

      // 拍摄说明
      .upload-guide {
        margin-bottom: 3rem;

        .upload-guide-text {
          font-size: 1.4rem;
          color: #666;
          line-height: 1.8;
          margin-bottom: 1.5rem;
          padding: 1.5rem 2rem;
          background: #fffbe6;
          border-left: 3px solid #faad14;
          border-radius: 0.4rem;
        }

        .upload-guide-images {
          display: flex;
          flex-wrap: nowrap;
          gap: 1.2rem;
          overflow-x: auto;
          padding-bottom: 0.8rem;

          img {
            flex: 0 0 auto;
            width: calc(25% - 0.9rem);
            min-width: 12rem;
            height: auto;
            display: block;
            border-radius: 0.6rem;
            border: 1px solid #e8e8e8;
          }
        }
      }

      // 图片上传区域
      .image-upload-section {
        display: flex;
        flex-wrap: nowrap;
        gap: 2rem;
        margin-bottom: 3rem;

        .image-upload-item {
          flex: 1 1 0;
          min-width: 0;
          aspect-ratio: 1;
          border-radius: 1rem;
          overflow: hidden;

            .image-preview {
              width: 100%;
              height: 100%;
              position: relative;

              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
              }

              &--viewable {
                cursor: pointer;

                .image-view-mask {
                  position: absolute;
                  inset: 0;
                  background: rgba(0, 0, 0, 0.45);
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  opacity: 0;
                  transition: opacity 0.25s ease;

                  .anticon {
                    font-size: 3rem;
                    color: #fff;
                  }
                }

                &:hover .image-view-mask {
                  opacity: 1;
                }
              }

              .image-actions {
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: rgba(0, 0, 0, 0.5);
              display: flex;
              align-items: center;
              justify-content: center;
              opacity: 0;
              transition: opacity 0.3s;

              .anticon {
                font-size: 2.5rem;
                color: white;
                cursor: pointer;
                transition: transform 0.3s;

                &:hover {
                  transform: scale(1.2);
                }
              }
            }

            &:hover .image-actions {
              opacity: 1;
            }
          }

          .image-placeholder {
            width: 100%;
            height: 100%;
            background: var(--grey-50, #f9f9f9);
            border: 2px dashed var(--grey-300, #d9d9d9);
            border-radius: 1rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.3s;

            &:hover {
              border-color: var(--PURPLE-800, #6a4df9);
              background: var(--PURPLE-50, #f5f5ff);
            }

            .anticon {
              font-size: 3rem;
              color: var(--grey-400, #959494);
              margin-bottom: 1rem;
            }

            .placeholder-text {
              font-size: 1.3rem;
              color: var(--grey-400, #959494);
            }
          }
        }
      }

      // 表单样式
      .upload-form {
        /deep/ .ant-form-item {
          margin-bottom: 2.5rem;

          .ant-form-item-label {
            label {
              font-size: 1.5rem;
              font-weight: 500;
              color: var(--grey-600, #2c2b2b);
            }
          }

          .ant-input,
          .ant-input-number,
          .ant-select,
          .ant-cascader {
            font-size: 1.5rem;
            border-radius: 0.8rem;
          }

          .ant-input-lg,
          .ant-input-number-lg,
          .ant-cascader-picker-lg {
            height: 4.5rem;
            font-size: 1.5rem;
          }

          .ant-cascader-picker {
            width: 100%;
            
            .ant-cascader-picker-label {
              font-size: 1.5rem;
            }
          }

          textarea.ant-input {
            border-radius: 0.8rem;
            font-size: 1.5rem;
            padding: 1.2rem;
          }

          .ant-checkbox-wrapper {
            font-size: 1.4rem;
            color: var(--grey-600, #2c2b2b);
          }
        }

        .submit-button-wrapper {
          display: flex;
          justify-content: center;
          margin-top: 4rem;

          .submit-button {
            width: 100%;
            max-width: 40rem;
            height: 5rem;
            font-size: 1.8rem;
            font-weight: 600;
            border-radius: 2.5rem;
            background: linear-gradient(135deg, #ffd976 0%, #ffbb55 100%);
            border: none;
            color: var(--grey-600, #2c2b2b);
            transition: all 0.3s;

            &:hover {
              transform: translateY(-2px);
              box-shadow: 0px 6px 16px rgba(255, 187, 85, 0.4);
            }
          }
        }
      }
    }
  }
}

// 响应式设计 - 平板
@media (max-width: 960px) {
  .upload-form-page {
    .upload-form-wrapper {
      padding: 3rem;

      .upload-form-content {
        .image-upload-section {
          gap: 1.5rem;
        }
      }
    }
  }
}

// 响应式设计 - 手机
@media (max-width: 768px) {
  .upload-form-page {
    padding: 2rem 1.5rem;
    min-height: auto;

    .upload-form-wrapper {
      padding: 3rem 2rem;
      border-radius: 1.5rem;
      max-width: 100%;

      .back-button {
        font-size: 4rem;
        margin-bottom: 2.5rem;

        .anticon {
          font-size: 4rem;
        }
      }

      .upload-form-content {
        .work-status-info {
          flex-direction: column;
          align-items: flex-start;
          gap: 1.5rem;
          padding: 1.5rem;

          .status-item {
            font-size: 4rem;

            .anticon {
              font-size: 4rem;
            }
          }
        }

        .reject-reason-box {
          padding: 1.5rem;

          .reject-reason-header {
            font-size: 4rem;
            margin-bottom: 1rem;

            .anticon {
              font-size: 4.5rem;
            }
          }

          .reject-reason-content {
            font-size: 3.5rem;
            padding-left: 5.3rem;
          }
        }

        .upload-tip {
          font-size: 4rem;
          margin-bottom: 2.5rem;
        }

        .upload-guide {
          margin-bottom: 2.5rem;

          .upload-guide-text {
            font-size: 2.8rem;
            padding: 2.5rem 3rem;
            margin-bottom: 2.5rem;
          }

          .upload-guide-images {
            gap: 2rem;

            img {
              width: calc(50% - 1rem);
              min-width: 10rem;
            }
          }
        }

        .image-upload-section {
          flex-wrap: nowrap;
          gap: 1.2rem;
          margin-bottom: 2.5rem;

          .image-upload-item {
            flex: 1 1 0;
            min-width: 0;

            .image-preview {
              height: 100%;
            }

            .image-placeholder {
              height: 100%;
              min-height: 15rem;

              .anticon {
                font-size: 4rem;
              }

              .placeholder-text {
                font-size: 4rem;
              }
            }
          }
        }

        .upload-form {
          /deep/ .ant-form-item {
            margin-bottom: 2rem;

            .ant-form-item-label {
              label {
                font-size: 4rem;
              }
            }

            .ant-input,
            .ant-input-number,
            .ant-select,
            .ant-cascader {
              font-size: 4rem;
            }

            .ant-input-lg,
            .ant-input-number-lg,
            .ant-cascader-picker-lg {
              height: 8rem;
              font-size: 4rem;
            }

            .ant-cascader-picker {
              .ant-cascader-picker-label {
                font-size: 4rem;
              }
            }

            textarea.ant-input {
              font-size: 4rem;
              padding: 1.2rem;
            }

            .ant-checkbox-wrapper {
              font-size: 4rem;
            }
          }

          .submit-button-wrapper {
            margin-top: 3rem;

            .submit-button {
              height: 8rem;
              font-size: 4rem;
              border-radius: 4rem;
            }
          }
        }
      }
    }
  }
}
</style>
