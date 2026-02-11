<template>
  <div class="auth-flow-overlay" v-if="visible">
    <div class="auth-flow-container">
      <!-- 关闭按钮 -->
      <div class="close-btn" @click="handleClose">
        <a-icon type="close" />
      </div>

      <!-- 注册页面 -->
      <div v-if="currentStep === 'register'" class="auth-content">
        <h1 class="page-title">注册账号</h1>
        <div class="form-container">
          <a-form :model="registerForm" @submit="handleRegister">
            <div class="form-item">
              <div class="input-label">
                <a-icon type="user" class="label-icon" />
                <span>邮箱</span>
              </div>
              <a-input
                v-model="registerForm.email"
                placeholder="输入邮箱"
                size="large"
                class="custom-input"
              />
            </div>

            <div class="form-item">
              <div class="input-label">
                <a-icon type="mail" class="label-icon" />
                <span>验证码</span>
              </div>
              <div class="code-input-wrapper">
                <a-input
                  v-model="registerForm.code"
                  placeholder="输入验证码"
                  size="large"
                  class="custom-input code-input"
                />
                <a-button
                  class="send-code-btn"
                  :disabled="!registerForm.email || sendCodeCountdown > 0"
                  @click="handleSendCode"
                >
                  {{ sendCodeCountdown > 0 ? `${sendCodeCountdown}秒后重发` : '发送验证码' }}
                </a-button>
              </div>
            </div>

            <div class="form-item">
              <div class="input-label">
                <a-icon type="lock" class="label-icon" />
                <span>密码</span>
              </div>
              <a-input-password
                v-model="registerForm.password"
                placeholder="输入密码"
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
              :disabled="!isRegisterFormValid"
            >
              注册
            </a-button>
          </a-form>

          <div class="form-footer">
            <a @click="currentStep = 'login'" class="link">登录账号</a>
          </div>
        </div>
      </div>

      <!-- 登录页面 -->
      <div v-else-if="currentStep === 'login'" class="auth-content">
        <h1 class="page-title">登录</h1>
        <div class="form-container">
          <a-form :model="loginForm" @submit="handleLogin">
            <div class="form-item">
              <div class="input-label">
                <a-icon type="user" class="label-icon" />
                <span>邮箱</span>
              </div>
              <a-input
                v-model="loginForm.email"
                placeholder="输入邮箱"
                size="large"
                class="custom-input"
              />
            </div>

            <div class="form-item">
              <div class="input-label">
                <a-icon type="lock" class="label-icon" />
                <span>密码</span>
              </div>
              <a-input-password
                v-model="loginForm.password"
                placeholder="输入密码"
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
              :disabled="!isLoginFormValid"
            >
              登录
            </a-button>
          </a-form>

          <div class="form-footer">
            <a @click="currentStep = 'register'" class="link">注册账号</a>
            <a @click="currentStep = 'forgot'" class="link">忘记密码</a>
          </div>
        </div>
      </div>

      <!-- 忘记密码页面 -->
      <div v-else-if="currentStep === 'forgot'" class="auth-content">
        <h1 class="page-title">忘记密码</h1>
        <div class="form-container">
          <a-form :model="forgotForm" @submit="handleForgot">
            <div class="form-item">
              <div class="input-label">
                <a-icon type="user" class="label-icon" />
                <span>邮箱</span>
              </div>
              <a-input
                v-model="forgotForm.email"
                placeholder="输入邮箱"
                size="large"
                class="custom-input"
              />
            </div>

            <div class="form-item">
              <div class="input-label">
                <a-icon type="mail" class="label-icon" />
                <span>验证码</span>
              </div>
              <div class="code-input-wrapper">
                <a-input
                  v-model="forgotForm.code"
                  placeholder="输入验证码"
                  size="large"
                  class="custom-input code-input"
                />
                <a-button
                  class="send-code-btn"
                  :disabled="!forgotForm.email || resetCodeCountdown > 0"
                  @click="handleSendResetCode"
                >
                  {{ resetCodeCountdown > 0 ? `${resetCodeCountdown}秒后重发` : '发送验证码' }}
                </a-button>
              </div>
            </div>

            <div class="form-item">
              <div class="input-label">
                <a-icon type="lock" class="label-icon" />
                <span>新密码</span>
              </div>
              <a-input-password
                v-model="forgotForm.newPassword"
                placeholder="输入新密码"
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
              :disabled="!isForgotFormValid"
            >
              重置密码
            </a-button>
          </a-form>

          <div class="form-footer">
            <a @click="currentStep = 'login'" class="link">返回登录</a>
          </div>
        </div>
      </div>

      <!-- 邮箱验证页面 -->
      <div v-else-if="currentStep === 'verify'" class="auth-content center">
        <div class="verify-icon">
          <img src="/bgImg/awards_mail.png" alt="发送重置邮件" class="upload-icon" />
        </div>
        <h1 class="page-title">验证邮箱</h1>
        <p class="verify-text">
          我们已发送验证链接到你注册的邮箱，去邮箱验证你的账户，开始上传作品吧！
        </p>
        <a-button
          type="primary"
          size="large"
          block
          class="submit-btn"
          :disabled="resendCountdown > 0"
          @click="handleResendEmail"
        >
          {{ resendCountdown > 0 ? `${resendCountdown}秒后重发` : '重发验证邮件' }}
        </a-button>
        <div class="back-link">
          <a @click="handleBackFromVerify" class="link">
            <a-icon type="arrow-left" /> 返回上一步
          </a>
        </div>
      </div>

      <!-- 验证成功页面 -->
      <div v-else-if="currentStep === 'success'" class="auth-content center">
        <div class="success-icon">
          <a-icon type="check-circle" theme="twoTone" two-tone-color="#52c41a" />
        </div>
        <h1 class="page-title">验证成功</h1>
        <p class="verify-text">
          开始上传你的作品吧！
        </p>
        <a-button
          size="large"
          block
          class="secondary-btn"
          @click="handleGoToUploadWork"
        >
          进入作品页面
        </a-button>
        <div class="back-link">
          <a @click="currentStep = 'login'" class="link">
            <a-icon type="arrow-left" /> 返回登录
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { login as saveLoginInfo } from '@/utils/auth';
import { login as loginApi, sendRegisterCode, register as registerApi, sendResetCode, resetPassword } from '@/api/artwork';

export default {
  name: 'AuthFlow',
  components: {
  },
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    initialStep: {
      type: String,
      default: 'login', // login, register, forgot, verify, success
    },
  },
  data() {
    return {
      currentStep: this.initialStep,
      registerForm: {
        email: '',
        code: '',
        password: '',
      },
      loginForm: {
        email: '',
        password: '',
      },
      forgotForm: {
        email: '',
        code: '',
        newPassword: '',
      },
      // 重发邮件倒计时
      resendCountdown: 0,
      resendTimer: null,
      // 发送验证码倒计时
      sendCodeCountdown: 0,
      sendCodeTimer: null,
      // 重置密码验证码倒计时
      resetCodeCountdown: 0,
      resetCodeTimer: null,
    };
  },
  computed: {
    isRegisterFormValid() {
      return this.registerForm.email && this.registerForm.code && this.registerForm.password;
    },
    isLoginFormValid() {
      return this.loginForm.email && this.loginForm.password;
    },
    isForgotFormValid() {
      return this.forgotForm.email && this.forgotForm.code && this.forgotForm.newPassword;
    },
  },
  watch: {
    visible(val) {
      if (val) {
        this.currentStep = this.initialStep;
        // 阻止背景滚动
        document.body.style.overflow = 'hidden';
      } else {
        // 恢复背景滚动
        document.body.style.overflow = '';
      }
    },
    currentStep(val) {
      // 当进入验证邮箱页面时，自动启动60秒倒计时
      if (val === 'verify') {
        this.resendCountdown = 60;
        this.startResendTimer();
      } else {
        // 离开验证页面时清除倒计时
        if (this.resendTimer) {
          clearInterval(this.resendTimer);
          this.resendTimer = null;
        }
        this.resendCountdown = 0;
      }
    },
  },
  methods: {
    handleClose() {
      this.$emit('update:visible', false);
      this.$emit('close');
    },

    async handleSendCode() {
      if (!this.registerForm.email) {
        this.$message.warning('请输入邮箱');
        return;
      }
      
      // 简单的邮箱格式验证
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.registerForm.email)) {
        this.$message.warning('请输入有效的邮箱地址');
        return;
      }

      // 在调用接口前启动倒计时
      this.sendCodeCountdown = 60;
      this.startSendCodeTimer();

      try {
        await sendRegisterCode(this.registerForm.email);
        
      } catch (error) {
        console.error('发送验证码失败:', error);
        // 接口报错时终止倒计时
        if (this.sendCodeTimer) {
          clearInterval(this.sendCodeTimer);
          this.sendCodeTimer = null;
        }
        this.sendCodeCountdown = 0;
      }
    },

    startSendCodeTimer() {
      // 清除之前的计时器
      if (this.sendCodeTimer) {
        clearInterval(this.sendCodeTimer);
      }
      
      // 启动新的计时器
      this.sendCodeTimer = setInterval(() => {
        this.sendCodeCountdown--;
        if (this.sendCodeCountdown <= 0) {
          clearInterval(this.sendCodeTimer);
          this.sendCodeTimer = null;
        }
      }, 1000);
    },

    async handleRegister(e) {
      e.preventDefault();
      if (!this.isRegisterFormValid) return;

      try {
        await registerApi({
          email: this.registerForm.email,
          code: this.registerForm.code,
          password: this.registerForm.password,
        });
        
        this.$message.success('注册成功！');
        // 注册成功后跳转到登录页面
        this.currentStep = 'login';
        // 清空注册表单
        this.registerForm = {
          email: '',
          code: '',
          password: '',
        };
      } catch (error) {
        console.error('注册失败:', error);
      }
    },

    async handleLogin(e) {
      e.preventDefault();
      if (!this.isLoginFormValid) return;

      try {
        // 调用登录接口
        const result = await loginApi(this.loginForm.email, this.loginForm.password);
        
        // 保存用户信息到会话中
        saveLoginInfo({ 
          email: this.loginForm.email,
          ...result 
        });
        
        this.$message.success('登录成功！');
        this.handleClose();
        this.$emit('login-success');
        
        // 跳转到个人作品页
        this.$router.push('/upload-work');
      } catch (error) {
        console.error('登录失败:', error);
      }
    },

    async handleSendResetCode() {
      if (!this.forgotForm.email) {
        this.$message.warning('请输入邮箱');
        return;
      }
      
      // 简单的邮箱格式验证
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.forgotForm.email)) {
        this.$message.warning('请输入有效的邮箱地址');
        return;
      }

      // 在调用接口前启动倒计时
      this.resetCodeCountdown = 60;
      this.startResetCodeTimer();

      try {
        await sendResetCode(this.forgotForm.email);
        
      } catch (error) {
        console.error('发送验证码失败:', error);
        // 接口报错时终止倒计时
        if (this.resetCodeTimer) {
          clearInterval(this.resetCodeTimer);
          this.resetCodeTimer = null;
        }
        this.resetCodeCountdown = 0;
      }
    },

    startResetCodeTimer() {
      // 清除之前的计时器
      if (this.resetCodeTimer) {
        clearInterval(this.resetCodeTimer);
      }
      
      // 启动新的计时器
      this.resetCodeTimer = setInterval(() => {
        this.resetCodeCountdown--;
        if (this.resetCodeCountdown <= 0) {
          clearInterval(this.resetCodeTimer);
          this.resetCodeTimer = null;
        }
      }, 1000);
    },

    async handleForgot(e) {
      e.preventDefault();
      if (!this.isForgotFormValid) return;

      try {
        await resetPassword({
          email: this.forgotForm.email,
          code: this.forgotForm.code,
          newPassword: this.forgotForm.newPassword,
        });
        
        this.$message.success('密码重置成功！');
        // 重置成功后跳转到登录页面
        this.currentStep = 'login';
        // 清空忘记密码表单
        this.forgotForm = {
          email: '',
          code: '',
          newPassword: '',
        };
      } catch (error) {
        console.error('重置密码失败:', error);
      }
    },

    handleResendEmail() {
      if (this.resendCountdown > 0) return;
      
      console.log('重发验证邮件');
      // TODO: 调用重发验证邮件接口
      this.$message.success('验证邮件已发送！');
      
      // 启动60秒倒计时
      this.resendCountdown = 60;
      this.startResendTimer();
    },

    startResendTimer() {
      // 清除之前的计时器
      if (this.resendTimer) {
        clearInterval(this.resendTimer);
      }
      
      // 启动新的计时器
      this.resendTimer = setInterval(() => {
        this.resendCountdown--;
        if (this.resendCountdown <= 0) {
          clearInterval(this.resendTimer);
          this.resendTimer = null;
        }
      }, 1000);
    },

    handleGoToUploadWork() {
      this.handleClose();
      // 跳转到上传作品页面
      this.$router.push('/awards/upload-work');
    },

    handleBackFromVerify() {
      // 根据之前的步骤返回
      // 如果是从注册来的，返回注册；如果是从忘记密码来的，返回忘记密码
      this.currentStep = 'login';
    },
  },
  beforeUnmount() {
    // 组件销毁时恢复滚动
    document.body.style.overflow = '';
    // 清除倒计时器
    if (this.resendTimer) {
      clearInterval(this.resendTimer);
      this.resendTimer = null;
    }
    if (this.sendCodeTimer) {
      clearInterval(this.sendCodeTimer);
      this.sendCodeTimer = null;
    }
    if (this.resetCodeTimer) {
      clearInterval(this.resetCodeTimer);
      this.resetCodeTimer = null;
    }
  },
};
</script>

<style lang="less" scoped>
.auth-flow-overlay {
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  bottom: 0;
  background: #FFFCF2;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  padding: 4rem 2rem;
  overflow-y: auto;
}

.auth-flow-container {
  position: relative;
  width: 100%;
  max-width: 50rem;
  background: #FFFCF2;
  border-radius: 0;
  padding: 4rem 2rem;
  min-height: auto;

  .close-btn {
    position: absolute;
    top: 2rem;
    right: 2rem;
    width: 3.2rem;
    height: 3.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #2c2b2b;
    font-size: 2rem;
    transition: all 0.3s;
    border-radius: 50%;
    z-index: 10;

    &:hover {
      background: rgba(0, 0, 0, 0.05);
      color: #ff9800;
    }
  }
}

.auth-content {
  &.center {
    text-align: center;
  }

  .page-title {
    text-align: center;
    color: #2c2b2b;
    font-size: 2.4rem;
    font-weight: 500;
    margin-bottom: 3rem;
  }

  .verify-icon,
  .success-icon {
    font-size: 10rem;
    margin-bottom: 2rem;

    .anticon-mail {
      color: #bdbdbd;
    }

    .anticon-check-circle {
      color: #52c41a;
    }
  }

  .verify-text {
    color: #2c2b2b;
    font-size: 1.6rem;
    line-height: 150%;
    margin-bottom: 3.2rem;
  }
}

.form-container {
    .form-item {
      margin-bottom: 3.2rem;

      .input-label {
        display: flex;
        align-items: center;
        margin-bottom: 1.2rem;
        color: #2c2b2b;
        font-size: 1.5rem;

        .label-icon {
          font-size: 1.8rem;
          margin-right: 0.8rem;
          color: #2c2b2b;
        }
      }

      .code-input-wrapper {
        display: flex;
        gap: 1.2rem;

        .code-input {
          flex: 1;
        }

        .send-code-btn {
          height: 5.6rem;
          padding: 0 2.4rem;
          border-radius: 2.8rem;
          border: 2px solid #ff9800;
          background: #ffffff;
          color: #2c2b2b;
          font-size: 1.4rem;
          font-weight: 500;
          white-space: nowrap;
          transition: all 0.3s;

          &:not(:disabled) {
            &:hover {
              background: #ff9800;
              color: #ffffff;
              border-color: #ff9800;
            }
          }

          &:disabled {
            background: #f5f5f5;
            border-color: #d9d9d9;
            color: #bdbdbd;
            cursor: not-allowed;
          }
        }
      }

      .custom-input {
        border-radius: 2.8rem;
        border: 2px solid #ff9800 !important;
        font-size: 1.5rem;
        padding: 1.4rem 2.4rem;
        height: 5.6rem;
        background: #ffffff;
        transition: box-shadow 0.3s ease;

        &:hover {
          border-color: #ff9800 !important;
        }

        &:focus {
          border-color: #ff9800 !important;
          box-shadow: 0 0 0 2px rgba(255, 152, 0, 0.1);
          outline: none;
        }

        &::placeholder {
          color: #bdbdbd;
        }
      }

    /deep/.ant-input-password {
      border-radius: 2.8rem;
      border: 2px solid #ff9800 !important;
      padding: 1.4rem 2.4rem;
      height: 5.6rem;
      background: #ffffff;
      transition: box-shadow 0.3s ease;

      &:hover {
        border-color: #ff9800 !important;
      }

      &:focus {
        border-color: #ff9800 !important;
        box-shadow: 0 0 0 2px rgba(255, 152, 0, 0.1);
        outline: none;
      }

      .ant-input {
        border: none;
        padding: 0;
        height: auto;
        font-size: 1.5rem;
        background: transparent;

        &:hover {
          border: none !important;
        }

        &:focus {
          border: none;
          box-shadow: none;
          outline: none;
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
    height: 5.2rem;
    border-radius: 2.6rem;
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

  .secondary-btn {
    margin-top: 1.6rem;
    height: 5.2rem;
    border-radius: 2.6rem;
    background: transparent;
    border: 2px solid #ff9800;
    color: #2c2b2b;
    font-size: 1.6rem;
    font-weight: 500;
    transition: all 0.3s;

    &:hover {
      background: rgba(255, 152, 0, 0.1);
      border-color: #f8b405;
      color: #2c2b2b;
      transform: translateY(-2px);
    }
  }

  .form-footer {
    display: flex;
    justify-content: space-between;
    margin-top: 2.4rem;

    &:has(.link:only-child) {
      justify-content: center;
    }

    .link {
      color: #2c2b2b;
      font-size: 1.4rem;
      cursor: pointer;
      text-decoration: none;
      transition: color 0.3s;

      &:hover {
        color: #ff9800;
        text-decoration: underline;
      }
    }
  }
}
.back-link {
  margin-top: 4rem;
  text-align: center;

  .link {
    color: #2c2b2b;
    font-size: 1.4rem;
    cursor: pointer;
    text-decoration: none;
    transition: color 0.3s;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;

    &:hover {
      color: #ff9800;
      text-decoration: underline;
    }

    .anticon {
      font-size: 1.2rem;
    }
  }
}
@media (min-width: 961px) {
  .auth-flow-overlay {
    top: 6rem;
    padding: 3rem 2rem;
  }
}
// 平板适配
@media (max-width: 1024px) and (min-width: 768px) {
  .auth-flow-overlay {
    padding: 3rem 2rem;
  }

  .auth-flow-container {
    max-width: 48rem;
    padding: 3rem 2rem;
  }

  .auth-content {
    .page-title {
      font-size: 2.8rem;
    }

    .verify-icon,
    .success-icon {
      font-size: 10rem;
    }

    .verify-text {
      font-size: 1.8rem;
    }
  }
}

// 手机适配
@media (max-width: 768px) {
  .auth-flow-overlay {
    padding: 2rem 1.6rem;
    align-items: center;
  }

  .auth-flow-container {
    max-width: none;
    width: 90%;
    border-radius: 2rem;
    padding: 4rem 3rem;

    .close-btn {
      top: 1.6rem;
      right: 1.6rem;
      width: 2.8rem;
      height: 2.8rem;
      font-size: 4rem;
    }
  }

  .auth-content {
    .page-title {
      font-size: 6rem;
      margin-bottom: 4rem;
    }

    .verify-icon,
    .success-icon {
      font-size: 12rem;
      margin-bottom: 3rem;
    }

    .verify-text {
      font-size: 4rem;
      margin-bottom: 3.6rem;
      line-height: 1.6;
    }
  }

  .form-container {
    .form-item {
      margin-bottom: 3.6rem;

      .input-label {
        font-size: 4rem;
        margin-bottom: 1.4rem;

        .label-icon {
          font-size: 4rem;
        }
      }

      .code-input-wrapper {
        gap: 2rem;

        .send-code-btn {
          height: 11rem;
          padding: 0 4rem;
          border-radius: 6rem;
          font-size: 3.5rem;
          border-width: 3px;
        }
      }

      .custom-input {
        font-size: 4rem;
        height: 11rem;
        padding: 2rem 6rem;
        border-radius: 6rem;
        border-width: 3px;

        &:hover {
          border-color: #ff9800 !important;
        }
      }

      /deep/.ant-input-password {
        height: 11rem;
        padding: 2rem 6rem;
        border-radius: 6rem;
        border-width: 3px;

        &:hover {
          border-color: #ff9800 !important;
        }

        .ant-input {
          font-size: 4rem;

          &:hover {
            border: none !important;
          }
        }
        .ant-input-suffix {
          .anticon {
            font-size: 4rem;
          }
        }
      }
    }

    .submit-btn {
      height: 8rem;
      font-size: 4rem;
      margin-top: 4rem;
      border-radius: 3.2rem;
    }

    .secondary-btn {
      height: 8rem;
      font-size: 4rem;
      margin-top: 2.4rem;
      border-radius: 3.2rem;
    }


    .form-footer {
      margin-top: 3.6rem;

      .link {
        font-size: 4rem;
      }
    }
  }
  .back-link {
    margin-top: 3rem;

    .link {
      font-size: 4rem;
    }
  }
}
</style>
