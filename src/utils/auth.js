/**
 * 认证工具函数
 * 用户信息只存储在会话中，关闭浏览器后自动清除
 */

// 登录 - 保存用户信息到会话
export function login(userInfo) {
  const data = {
    ...userInfo,
    loginTime: new Date().toISOString(),
  };
  sessionStorage.setItem('userInfo', JSON.stringify(data));
  sessionStorage.setItem('isLoggedIn', 'true');
}

// 登出 - 清除会话信息
export function logout() {
  sessionStorage.removeItem('userInfo');
  sessionStorage.removeItem('isLoggedIn');
}

// 检查是否已登录
export function isLoggedIn() {
  return sessionStorage.getItem('isLoggedIn') === 'true';
}

// 获取用户信息
export function getLoginInfo() {
  const userInfo = sessionStorage.getItem('userInfo');
  return userInfo ? JSON.parse(userInfo) : null;
}

// 获取用户邮箱
export function getUserEmail() {
  const userInfo = getLoginInfo();
  return userInfo?.email || '';
}
