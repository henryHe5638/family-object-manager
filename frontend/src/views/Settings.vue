<template>
  <Layout>
    <div class="px-4 sm:px-0">
      <div class="page-header">
        <h1 class="page-title">系统设置</h1>
      </div>

      <div class="mt-0 space-y-5">
        <!-- 游客注册设置 -->
        <div class="card p-5 sm:p-6">
          <div class="flex items-center justify-between gap-4">
            <div class="flex items-center gap-3 min-w-0">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </span>
              <div class="min-w-0">
                <h3 class="card-title">允许游客注册</h3>
                <p class="card-subtitle">开启后，新用户可以自行注册账号</p>
              </div>
            </div>
            <label class="relative inline-flex shrink-0 items-center cursor-pointer">
              <input type="checkbox" class="sr-only" :checked="allowGuestRegister" @change="toggleGuestRegister" />
              <span :class="['w-11 h-6 rounded-full transition-colors duration-200', allowGuestRegister ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600']"></span>
              <span :class="['absolute left-0 top-0 mt-0.5 ml-0.5 inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200', allowGuestRegister ? 'translate-x-5' : 'translate-x-0']"></span>
            </label>
          </div>
        </div>

        <!-- 网站地址设置 -->
        <div class="card">
          <div class="card-body">
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M13.828 10.172a4 4 0 010 5.656l-2.828 2.828a4 4 0 11-5.656-5.656l1.5-1.5m5.656 0l1.5-1.5a4 4 0 015.656 5.656l-2.828 2.828" />
                </svg>
              </span>
              <div>
                <label for="site_url" class="card-title">网站地址</label>
                <p class="card-subtitle">用于生成二维码跳转链接，请填写完整的网址（如: https://example.com）</p>
              </div>
            </div>
            <div class="mt-4 flex flex-col sm:flex-row gap-3">
              <input
                id="site_url"
                v-model="siteUrl"
                type="url"
                placeholder="https://example.com"
                class="input flex-1"
              />
              <button @click="saveSiteUrl" class="btn btn-primary shrink-0">
                保存
              </button>
            </div>
          </div>
        </div>

        <!-- 修改密码 -->
        <div class="card">
          <div class="card-header">
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </span>
              <div>
                <h3 class="card-title">修改密码</h3>
                <p class="card-subtitle">定期更换密码，保护账号安全</p>
              </div>
            </div>
          </div>
          <div class="card-body">
            <form @submit.prevent="changePassword" class="space-y-4">
              <div>
                <label for="old_password" class="form-label">当前密码</label>
                <input
                  id="old_password"
                  v-model="passwordForm.oldPassword"
                  type="password"
                  required
                  class="input mt-1"
                />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="new_password" class="form-label">新密码</label>
                  <input
                    id="new_password"
                    v-model="passwordForm.newPassword"
                    type="password"
                    required
                    minlength="6"
                    class="input mt-1"
                  />
                  <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">密码长度至少 6 位</p>
                </div>
                <div>
                  <label for="confirm_password" class="form-label">确认新密码</label>
                  <input
                    id="confirm_password"
                    v-model="passwordForm.confirmPassword"
                    type="password"
                    required
                    class="input mt-1"
                  />
                </div>
              </div>
              <div class="flex justify-end">
                <button
                  type="submit"
                  class="btn btn-primary"
                >
                  修改密码
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- 保存提示 -->
        <div v-if="saveMessage" class="flex items-start gap-2 rounded-xl border border-emerald-200/70 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10 p-4">
          <svg class="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm font-medium text-emerald-800 dark:text-emerald-300">{{ saveMessage }}</p>
        </div>

        <!-- 错误提示 -->
        <div v-if="errorMessage" class="flex items-start gap-2 rounded-xl border border-red-200/70 dark:border-red-500/20 bg-red-50 dark:bg-red-500/10 p-4">
          <svg class="mt-0.5 h-4 w-4 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-sm font-medium text-red-800 dark:text-red-300">{{ errorMessage }}</p>
        </div>

        <!-- 数据管理 -->
        <div class="card">
          <div class="card-header">
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </span>
              <div>
                <h3 class="card-title">数据管理</h3>
                <p class="card-subtitle">备份、恢复或重置系统数据</p>
              </div>
            </div>
          </div>
          <div class="card-body">
            <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <!-- 导出数据 -->
              <div class="flex flex-col justify-between rounded-xl border border-gray-200/80 dark:border-gray-700/70 bg-gray-50/50 dark:bg-gray-700/10 p-4">
                <div>
                  <h4 class="text-sm font-semibold text-gray-900 dark:text-white">导出数据库</h4>
                  <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">导出完整的数据库文件作为备份</p>
                </div>
                <button
                  @click="exportDatabase"
                  :disabled="isExporting"
                  class="mt-3 btn btn-secondary self-start"
                >
                  <svg v-if="isExporting" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg v-else class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  {{ isExporting ? '导出中...' : '导出数据库' }}
                </button>
              </div>

              <!-- 导入数据 -->
              <div class="flex flex-col justify-between rounded-xl border border-gray-200/80 dark:border-gray-700/70 bg-gray-50/50 dark:bg-gray-700/10 p-4">
                <div>
                  <h4 class="text-sm font-semibold text-gray-900 dark:text-white">导入数据库</h4>
                  <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">从备份文件恢复数据，上传后需手动重启后端服务器</p>
                </div>
                <input
                  ref="fileInput"
                  type="file"
                  accept=".db,.sqlite"
                  @change="importDatabase"
                  class="hidden"
                />
                <button
                  @click="triggerFileInput"
                  :disabled="isImporting"
                  class="mt-3 btn btn-secondary self-start"
                >
                  <svg v-if="isImporting" class="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <svg v-else class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5-5 5 5M12 5v12" />
                  </svg>
                  {{ isImporting ? '导入中...' : '导入数据库' }}
                </button>
              </div>

              <!-- 重置数据库 -->
              <div class="flex flex-col justify-between rounded-xl border border-red-200/70 dark:border-red-500/20 bg-red-50/50 dark:bg-red-500/5 p-4 lg:col-span-2">
                <div>
                  <h4 class="text-sm font-semibold text-red-600 dark:text-red-400">重置数据库</h4>
                  <p class="mt-1 text-sm text-red-500/90 dark:text-red-400/80">危险操作：将删除所有数据，此操作不可恢复</p>
                </div>
                <button
                  @click="showResetConfirm"
                  class="mt-3 btn btn-danger self-start"
                >
                  重置数据库
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 重置确认对话框 -->
      <BaseModal
        :show="showResetDialog"
        title="确认重置数据库？"
        max-width="max-w-md"
        @close="closeResetDialog"
      >
        <div class="text-center">
          <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30">
            <svg class="h-6 w-6 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div class="mt-2 px-7 py-3">
            <p class="text-sm text-gray-500 dark:text-gray-400">此操作将删除所有物品、抽屉、地点和类目数据，且无法恢复。</p>
            <p class="mt-2 text-sm font-semibold text-red-600 dark:text-red-400">请在下方输入"确认重置"以继续</p>
            <input
              v-model="resetConfirmText"
              type="text"
              placeholder="输入：确认重置"
              class="input mt-3"
            />
          </div>
          <div class="flex gap-3 px-4 py-3">
            <button
              @click="closeResetDialog"
              class="btn btn-secondary flex-1"
            >
              取消
            </button>
            <button
              @click="confirmReset"
              :disabled="resetConfirmText !== '确认重置' || isResetting"
              class="btn btn-danger flex-1"
            >
              {{ isResetting ? '重置中...' : '确认重置' }}
            </button>
          </div>
        </div>
      </BaseModal>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import Layout from '../components/Layout.vue';
import BaseModal from '../components/BaseModal.vue';
import { settingsApi, authApi } from '../api/modules';
import axios from 'axios';

const allowGuestRegister = ref(false);
const siteUrl = ref('');
const saveMessage = ref('');
const errorMessage = ref('');
const isExporting = ref(false);
const isImporting = ref(false);
const isResetting = ref(false);
const showResetDialog = ref(false);
const resetConfirmText = ref('');
const fileInput = ref<HTMLInputElement | null>(null);

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
});

const loadSettings = async () => {
  try {
    const settings = await settingsApi.getAll();
    const data = settings.data || settings;
    const guestRegisterSetting = data.find((s: any) => s.key === 'allow_guest_register');
    const siteUrlSetting = data.find((s: any) => s.key === 'site_url');
    
    allowGuestRegister.value = guestRegisterSetting?.value === '1' || guestRegisterSetting?.value === 'true';
    siteUrl.value = siteUrlSetting?.value || '';
  } catch (error: any) {
    console.error('加载设置失败:', error);
    errorMessage.value = error.response?.data?.error || '加载设置失败';
    setTimeout(() => errorMessage.value = '', 3000);
  }
};

const toggleGuestRegister = async () => {
  try {
    const newValue = !allowGuestRegister.value;
    await settingsApi.update('allow_guest_register', { value: newValue ? '1' : '0' });
    allowGuestRegister.value = newValue;
    
    saveMessage.value = '设置已保存';
    setTimeout(() => saveMessage.value = '', 3000);
  } catch (error: any) {
    console.error('保存设置失败:', error);
    errorMessage.value = error.response?.data?.error || '保存设置失败';
    setTimeout(() => errorMessage.value = '', 3000);
  }
};

const saveSiteUrl = async () => {
  try {
    if (!siteUrl.value) {
      errorMessage.value = '请输入网站地址';
      setTimeout(() => errorMessage.value = '', 3000);
      return;
    }
    
    // 验证URL格式
    try {
      new URL(siteUrl.value);
    } catch {
      errorMessage.value = '请输入有效的网址（如: https://example.com）';
      setTimeout(() => errorMessage.value = '', 3000);
      return;
    }
    
    await settingsApi.update('site_url', { value: siteUrl.value });
    
    saveMessage.value = '网站地址已保存';
    setTimeout(() => saveMessage.value = '', 3000);
  } catch (error: any) {
    console.error('保存网站地址失败:', error);
    errorMessage.value = error.response?.data?.error || '保存网站地址失败';
    setTimeout(() => errorMessage.value = '', 3000);
  }
};

const changePassword = async () => {
  try {
    // 验证新密码和确认密码是否一致
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      errorMessage.value = '两次输入的新密码不一致';
      setTimeout(() => errorMessage.value = '', 3000);
      return;
    }

    // 调用修改密码API
    await authApi.changePassword({
      oldPassword: passwordForm.oldPassword,
      newPassword: passwordForm.newPassword
    });
    
    // 重置表单
    passwordForm.oldPassword = '';
    passwordForm.newPassword = '';
    passwordForm.confirmPassword = '';
    
    saveMessage.value = '密码修改成功';
    setTimeout(() => saveMessage.value = '', 3000);
  } catch (error: any) {
    console.error('修改密码失败:', error);
    errorMessage.value = error.response?.data?.error || '修改密码失败';
    setTimeout(() => errorMessage.value = '', 3000);
  }
};

// 导出数据库
const exportDatabase = async () => {
  try {
    isExporting.value = true;
    const response = await settingsApi.exportDatabase();

    // 创建下载链接
    const url = window.URL.createObjectURL(new Blob([response as any]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `family-manager-backup-${new Date().toISOString().split('T')[0]}.db`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    saveMessage.value = '数据库导出成功';
    setTimeout(() => saveMessage.value = '', 3000);
  } catch (error: any) {
    console.error('导出数据库失败:', error);
    errorMessage.value = error.response?.data?.error || '导出数据库失败';
    setTimeout(() => errorMessage.value = '', 3000);
  } finally {
    isExporting.value = false;
  }
};

// 触发文件选择
const triggerFileInput = () => {
  fileInput.value?.click();
};

// 导入数据库
const importDatabase = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  
  if (!file) return;

  // 验证文件类型
  if (!file.name.endsWith('.db') && !file.name.endsWith('.sqlite')) {
    errorMessage.value = '请选择有效的数据库文件 (.db 或 .sqlite)';
    setTimeout(() => errorMessage.value = '', 3000);
    target.value = '';
    return;
  }

  try {
    isImporting.value = true;
    const result = await settingsApi.importDatabase(file);
    
    saveMessage.value = '数据库文件已上传并备份，请手动重启后端服务器以应用更改';
    
    // 不自动刷新页面，等待用户手动重启服务器
  } catch (error: any) {
    console.error('导入数据库失败:', error);
    errorMessage.value = error.response?.data?.error || '导入数据库失败';
    setTimeout(() => errorMessage.value = '', 3000);
  } finally {
    isImporting.value = false;
    target.value = '';
  }
};

// 显示重置确认对话框
const showResetConfirm = () => {
  showResetDialog.value = true;
  resetConfirmText.value = '';
};

// 关闭重置对话框
const closeResetDialog = () => {
  showResetDialog.value = false;
  resetConfirmText.value = '';
};

// 确认重置
const confirmReset = async () => {
  if (resetConfirmText.value !== '确认重置') {
    return;
  }

  try {
    isResetting.value = true;
    await axios.post(
      'http://localhost:3000/api/settings/reset-database',
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      }
    );

    saveMessage.value = '数据库已重置，页面将在3秒后刷新';
    setTimeout(() => {
      window.location.reload();
    }, 3000);
    closeResetDialog();
  } catch (error: any) {
    console.error('重置数据库失败:', error);
    errorMessage.value = error.response?.data?.error || '重置数据库失败';
    setTimeout(() => errorMessage.value = '', 3000);
  } finally {
    isResetting.value = false;
  }
};

onMounted(() => {
  loadSettings();
});
</script>
