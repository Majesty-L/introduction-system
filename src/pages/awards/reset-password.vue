<template>
  <a-layout class="reset-password-layout">
    <div class="reset-password-container">

      <!-- 主内容区域 -->
      <div class="reset-content">
        <div class="reset-form-container">
          <h2 class="form-title">重置密码</h2>
          <a-form :model="resetForm" @submit="handleReset">
            <div class="form-item">
              <div class="input-label">
                <a-icon type="lock" class="label-icon" />
                <span>新密码</span>
              </div>
              <a-input-password
                v-model="resetForm.password"
                placeholder="请输入新密码"
                size="large"
                class="custom-input"
              />
            </div>

            <div class="form-item">
              <div class="input-label">
                <a-icon type="lock" class="label-icon" />
                <span>确认密码</span>
              </div>
              <a-input-password
                v-model="resetForm.confirmPassword"
                placeholder="请再次输入新密码"
                size="large"
                class="custom-input"
              />
            </div>

            <a-button
              type="primary"
              html-type="submit"
              size="large"
              block
              class="submit-btn"
              :disabled="!isFormValid"
            >
              重置密码
            </a-button>
          </a-form>
        </div>
      </div>
    </div>
  </a-layout>
</template>

<script>
import { resetPassword } from '@/api/artwork';

export default {
  name: "ResetPassword",
  data() {
    return {
      resetForm: {
        password: "",
        confirmPassword: "",
      },
      email: '',
      code: '',
    };
  },
  computed: {
    isFormValid() {
      return this.resetForm.password && this.resetForm.confirmPassword;
    },
  },
  mounted() {
    // 从 URL 获取邮箱和验证码
    this.email = this.$route.query.email || '';
    this.code = this.$route.query.code || '';
    
    // 如果没有邮箱或验证码，提示错误并跳转
    if (!this.email || !this.code) {
      this.$message.error('无效的重置密码链接');
      setTimeout(() => {
        this.$router.push('/');
      }, 2000);
    }
  },
  methods: {
    goHome() {
      this.$router.push("/");
    },
    async handleReset(e) {
      e.preventDefault();

      // 验证两次密码是否一致
      if (this.resetForm.password !== this.resetForm.confirmPassword) {
        this.$message.error("两次输入的密码不一致");
        return;
      }

      // 验证密码长度
      if (this.resetForm.password.length < 6) {
        this.$message.error("密码长度不能少于6位");
        return;
      }

      try {
        // 调用重置密码接口
        await resetPassword({
          email: this.email,
          code: this.code,
          newPassword: this.resetForm.password,
        });
        
        this.$message.success("密码重置成功！");
        
        // 重置成功后跳转到首页
        setTimeout(() => {
          this.$router.push("/");
        }, 1500);
      } catch (error) {
        console.error('重置密码失败:', error);
        this.$message.error(error.message || '重置密码失败，请检查验证码是否有效');
      }
    },
  },
};
</script>
<style lang="less" scoped>
.reset-password-layout {
  min-height: 100vh;
  background: #FFFCF2;
}

.reset-password-container {
  max-width: 1440px;
  margin: 0 auto;
  padding: 2rem;
}

.reset-header {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 3.2rem 0 2rem;

  .logo {
    height: 8rem;
    cursor: pointer;
    transition: transform 0.3s;

    &:hover {
      transform: scale(1.05);
    }
  }
}

.reset-content {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 4rem;
  min-height: calc(100vh - 16rem);
}

.reset-form-container {
  background: #FFFCF2;
  border-radius: 0;
  padding: 0;
  width: 50rem;
  box-shadow: none;

  .form-title {
    color: #2c2b2b;
    font-size: 2.4rem;
    font-weight: 500;
    text-align: center;
    margin-bottom: 3rem;
  }

  .form-item {
    margin-bottom: 2.4rem;

    .input-label {
      display: flex;
      align-items: center;
      margin-bottom: 1rem;
      color: #2c2b2b;
      font-size: 1.4rem;

      .label-icon {
        font-size: 1.6rem;
        margin-right: 0.8rem;
        color: #2c2b2b;
      }
    }

    .custom-input {
      border-radius: 2.4rem;
      border: 2px solid #ff9800;
      font-size: 1.4rem;
      padding: 1.2rem 2rem;
      height: 4.8rem;
      background: #ffffff;

      &:focus,
      &:hover {
        border-color: #ff9800;
        box-shadow: 0 0 0 2px rgba(255, 152, 0, 0.1);
      }

      &::placeholder {
        color: #bdbdbd;
      }
    }

    /deep/.ant-input-password {
      border-radius: 2.4rem;
      border: 2px solid #ff9800;
      padding: 1.2rem 2rem;
      height: 4.8rem;
      background: #ffffff;

      &:focus,
      &:hover {
        border-color: #ff9800;
        box-shadow: 0 0 0 2px rgba(255, 152, 0, 0.1);
      }

      .ant-input {
        border: none;
        padding: 0;
        height: auto;
        font-size: 1.4rem;
        background: transparent;

        &:focus,
        &:hover {
          border: none;
          box-shadow: none;
        }

        &::placeholder {
          color: #bdbdbd;
        }
      }

      .ant-input-suffix {
        .anticon {
          color: #bdbdbd;
          font-size: 1.6rem;
        }
      }
    }
  }

  .submit-btn {
    margin-top: 3.2rem;
    height: 4.8rem;
    border-radius: 2.4rem;
    background: #e0e0e0;
    border: none;
    color: #9e9e9e;
    font-size: 1.6rem;
    font-weight: 500;
    transition: all 0.3s;

    &:not(:disabled) {
      background: #ffc632;
      color: #2c2b2b;
      box-shadow: 0px 4px 12px rgba(255, 198, 50, 0.3);

      &:hover {
        background: #f8b405;
        box-shadow: 0px 6px 16px rgba(255, 198, 50, 0.4);
        transform: translateY(-2px);
      }
    }

    &:disabled {
      cursor: not-allowed;
    }
  }
}

// 平板适配 (768px - 1024px)
@media (max-width: 1024px) and (min-width: 768px) {
  .reset-header {
    padding: 2.4rem 0 1.6rem;

    .logo {
      height: 7rem;
    }
  }

  .reset-content {
    padding-top: 3rem;
    align-items: center;
  }

  .reset-form-container {
    width: 60rem;

    .form-title {
      font-size: 2.2rem;
    }
  }
}

// 手机适配 (<768px)
@media (max-width: 768px) {
  .reset-password-container {
    padding: 2rem 1.6rem;
    max-width: 100%;
  }

  .reset-header {
    padding: 2rem 1.6rem 1.6rem;

    .logo {
      height: 5.6rem;
    }
  }

  .reset-content {
    padding-top: 2rem;
    min-height: calc(100vh - 10rem);
    align-items: center;
    display: flex;
    justify-content: center;
  }

  .reset-form-container {
    padding: 4rem 3rem;
    border-radius: 2rem;
    width: 90rem;

    .form-title {
      font-size: 3.2rem;
      margin-bottom: 4rem;
    }

    .form-item {
      margin-bottom: 3.6rem;

      .input-label {
        font-size: 2rem;
        margin-bottom: 1.4rem;

        .label-icon {
          font-size: 2.2rem;
        }
      }

      .custom-input {
        font-size: 2rem;
        height: 7rem;
        padding: 2rem 3rem;
        border-radius: 3.5rem;
      }

      /deep/.ant-input-password {
        height: 7rem;
        padding: 2rem 3rem;
        border-radius: 3.5rem;

        .ant-input {
          font-size: 2rem;
        }

        .ant-input-suffix {
          .anticon {
            font-size: 2.2rem;
          }
        }
      }
    }

    .submit-btn {
      height: 6.4rem;
      font-size: 2.1rem;
      margin-top: 4rem;
      border-radius: 3.2rem;
    }
  }
}
</style>
