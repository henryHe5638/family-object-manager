<template>
  <div class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
    <div class="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-blue-500/15 dark:bg-blue-500/10 blur-3xl"></div>
    <div class="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-indigo-500/15 dark:bg-indigo-500/10 blur-3xl"></div>

    <div class="relative w-full max-w-md">
      <div class="flex flex-col items-center mb-6 text-center">
        <AppLogo class="h-14 w-14 drop-shadow-sm" />
        <h1 class="mt-4 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">家庭物资管理系统</h1>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">井井有条，心里有数</p>
      </div>

      <div class="card p-6 sm:p-8 shadow-xl shadow-gray-200/70 dark:shadow-black/30">
        <h2 class="text-lg font-semibold text-gray-900 dark:text-white">注册新账号</h2>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">创建账号，开始管理家庭物资</p>

        <form class="mt-6 space-y-4" @submit.prevent="handleRegister">
          <div>
            <label for="username" class="form-label">用户名</label>
            <input
              id="username"
              v-model="username"
              name="username"
              type="text"
              autocomplete="username"
              required
              class="input"
              placeholder="请输入用户名"
            />
          </div>
          <div>
            <label for="email" class="form-label">邮箱（可选）</label>
            <input
              id="email"
              v-model="email"
              name="email"
              type="email"
              autocomplete="email"
              class="input"
              placeholder="请输入邮箱"
            />
          </div>
          <div>
            <label for="password" class="form-label">密码</label>
            <input
              id="password"
              v-model="password"
              name="password"
              type="password"
              autocomplete="new-password"
              required
              class="input"
              placeholder="请输入密码"
            />
          </div>
          <div>
            <label for="confirm-password" class="form-label">确认密码</label>
            <input
              id="confirm-password"
              v-model="confirmPassword"
              name="confirm-password"
              type="password"
              autocomplete="new-password"
              required
              class="input"
              placeholder="请再次输入密码"
            />
          </div>

          <div v-if="error" class="flex items-start gap-2 rounded-lg bg-red-50 dark:bg-red-500/10 p-3">
            <svg class="mt-0.5 h-4 w-4 shrink-0 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="text-sm font-medium text-red-700 dark:text-red-300">{{ error }}</h3>
          </div>

          <div v-if="success" class="flex items-start gap-2 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 p-3">
            <svg class="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="text-sm font-medium text-emerald-700 dark:text-emerald-300">{{ success }}</h3>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="btn btn-primary w-full !py-2.5"
          >
            {{ loading ? '注册中...' : '注册' }}
          </button>

          <div class="text-center">
            <router-link to="/login" class="text-sm font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
              已有账号？立即登录
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { settingsApi, authApi } from '../api/modules';
import AppLogo from '../components/AppLogo.vue';

const router = useRouter();
const authStore = useAuthStore();

const username = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const loading = ref(false);
const error = ref('');
const success = ref('');

onMounted(async () => {
  try {
    const settingsRes: any = await settingsApi.getAll();
    const guest = settingsRes.find((s: any) => s.key === 'allow_guest_register');
    const allow = guest ? (guest.value === '1' || guest.value === 'true') : true;
    const countRes: any = await authApi.getUserCount();
    const userCount = countRes.count ?? 0;
    if (!allow && userCount > 0) {
      // 不允许注册且已有用户，跳转到登录
      router.push('/login');
    }
  } catch (err) {
    // ignore
  }
});

const handleRegister = async () => {
  error.value = '';
  success.value = '';

  if (!username.value || !password.value) {
    error.value = '请输入用户名和密码';
    return;
  }

  if (password.value !== confirmPassword.value) {
    error.value = '两次输入的密码不一致';
    return;
  }

  loading.value = true;

  try {
    await authStore.register(username.value, password.value, email.value);
    success.value = '注册成功！3秒后跳转到登录页面...';
    setTimeout(() => {
      router.push('/login');
    }, 3000);
  } catch (err: any) {
    error.value = err.message || '注册失败';
  } finally {
    loading.value = false;
  }
};
</script>
