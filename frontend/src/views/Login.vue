<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-white">
          登录家庭物资管理系统
        </h2>
      </div>
      <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
        <div class="rounded-md shadow-sm -space-y-px">
          <div>
            <label for="username" class="sr-only">用户名</label>
            <input
              id="username"
              v-model="username"
              name="username"
              type="text"
              required
              class="input relative rounded-t-md rounded-b-none focus:z-10"
              placeholder="用户名"
            />
          </div>
          <div>
            <label for="password" class="sr-only">密码</label>
            <input
              id="password"
              v-model="password"
              name="password"
              type="password"
              required
              class="input relative rounded-t-none rounded-b-md focus:z-10"
              placeholder="密码"
            />
          </div>
        </div>

        <div v-if="error" class="rounded-md bg-red-50 dark:bg-red-900/30 p-4">
          <div class="flex">
            <div class="ml-3">
              <h3 class="text-sm font-medium text-red-800 dark:text-red-300">{{ error }}</h3>
            </div>
          </div>
        </div>

        <div>
          <button
            type="submit"
            :disabled="loading"
            class="btn btn-primary w-full"
          >
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </div>

            <div class="text-center" v-if="showRegister">
              <router-link to="/register" class="text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300">
                还没有账号？立即注册
              </router-link>
            </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { settingsApi, authApi } from '../api/modules';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const username = ref('');
const password = ref('');
const loading = ref(false);
const error = ref('');
const showRegister = ref(true);

onMounted(async () => {
  try {
    const settingsRes: any = await settingsApi.getAll();
    const guest = settingsRes.find((s: any) => s.key === 'allow_guest_register');
    const allow = guest ? (guest.value === '1' || guest.value === 'true' || guest.value === 'true') : true;

    // 如果数据库没有用户，仍然允许注册（首次初始化）
    try {
      const countRes: any = await authApi.getUserCount();
      const userCount = countRes.count ?? 0;
      showRegister.value = allow || userCount === 0;
    } catch (err) {
      showRegister.value = allow;
    }
  } catch (err) {
    // 如果获取设置失败，默认显示注册
    showRegister.value = true;
  }
});

const handleLogin = async () => {
  if (!username.value || !password.value) {
    error.value = '请输入用户名和密码';
    return;
  }

  loading.value = true;
  error.value = '';

  try {
    await authStore.login(username.value, password.value);
    // 登录成功后跳回来源地址（如扫码进入的页面）
    const redirect = route.query.redirect as string | undefined;
    router.push(redirect && redirect.startsWith('/') ? redirect : '/');
  } catch (err: any) {
    error.value = err.message || '登录失败';
  } finally {
    loading.value = false;
  }
};
</script>
