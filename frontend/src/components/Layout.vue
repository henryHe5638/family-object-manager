<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
    <header class="sticky top-0 z-40 border-b border-gray-200/80 dark:border-gray-700/80 bg-white/85 dark:bg-gray-900/90 backdrop-blur-md">
      <div class="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between gap-3">
          <!-- 品牌与桌面导航 -->
          <div class="flex items-center min-w-0 gap-2">
            <router-link to="/" class="flex items-center gap-2.5 shrink-0 rounded-lg py-1 pr-2 hover:opacity-90 transition-opacity">
              <AppLogo class="h-9 w-9 drop-shadow-sm" />
              <span class="min-w-0">
                <span class="block text-sm sm:text-base font-bold tracking-tight text-gray-900 dark:text-white leading-tight truncate">家庭物资管理</span>
                <span class="hidden xl:block text-[11px] text-gray-400 dark:text-gray-500 leading-tight">井井有条，心里有数</span>
              </span>
            </router-link>

            <nav class="hidden lg:flex items-center gap-1 lg:ml-4">
              <router-link
                v-for="item in navItems"
                :key="item.to"
                :to="item.to"
                class="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap"
                :class="isActive(item)
                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800'"
              >
                <svg class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" :d="item.icon" />
                </svg>
                {{ item.label }}
              </router-link>
            </nav>
          </div>

          <!-- 右侧工具区 -->
          <div class="flex items-center gap-1.5 sm:gap-2">
            <ExpiryBell />

            <button
              @click="themeStore.toggleTheme()"
              class="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors"
              :title="themeStore.isDark ? '切换到亮色模式' : '切换到暗色模式'"
              :aria-label="themeStore.isDark ? '切换到亮色模式' : '切换到暗色模式'"
            >
              <svg v-if="!themeStore.isDark" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>

            <div class="hidden h-6 w-px bg-gray-200 dark:bg-gray-700 sm:block"></div>

            <div class="hidden sm:flex sm:items-center sm:gap-3">
              <div class="flex items-center gap-2.5">
                <span class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-semibold text-white shadow-sm">
                  {{ userInitial }}
                </span>
                <span class="flex flex-col leading-tight">
                  <span class="text-sm font-medium text-gray-800 dark:text-gray-100 max-w-[8rem] truncate">{{ authStore.user?.username }}</span>
                  <span v-if="authStore.isAdmin" class="text-[11px] font-medium text-blue-600 dark:text-blue-400">管理员</span>
                </span>
              </div>
              <button
                @click="handleLogout"
                class="btn btn-secondary btn-sm"
              >
                退出登录
              </button>
            </div>

            <!-- 移动端菜单按钮 -->
            <button
              @click="showMobileMenu = !showMobileMenu"
              class="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white transition-colors"
              aria-label="菜单"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path v-if="!showMobileMenu" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- 移动端和中等屏幕菜单 -->
      <div v-if="showMobileMenu" class="lg:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg">
        <div class="px-3 py-3 space-y-1 max-h-[70vh] overflow-y-auto">
          <router-link
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            @click="showMobileMenu = false"
            class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
            :class="isActive(item)
              ? 'bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'"
          >
            <svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" :d="item.icon" />
            </svg>
            {{ item.label }}
          </router-link>
        </div>
        <div class="border-t border-gray-200 dark:border-gray-700 px-4 py-3">
          <div class="flex items-center gap-3">
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-semibold text-white">
              {{ userInitial }}
            </span>
            <span class="text-sm font-medium text-gray-800 dark:text-gray-200">{{ authStore.user?.username }}</span>
            <span v-if="authStore.isAdmin" class="badge badge-blue">管理员</span>
          </div>
          <button
            @click="handleLogout"
            class="btn btn-secondary w-full mt-3"
          >
            退出登录
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-[1600px] mx-auto py-6 px-4 sm:px-6 lg:px-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useThemeStore } from '../stores/theme';
import { useRoute, useRouter } from 'vue-router';
import ExpiryBell from './ExpiryBell.vue';
import AppLogo from './AppLogo.vue';

interface NavItem {
  to: string;
  label: string;
  icon: string;
  exact?: boolean;
  adminOnly?: boolean;
}

const navItems = computed<NavItem[]>(() => {
  const items: NavItem[] = [
    { to: '/', label: '首页', exact: true, icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10' },
    { to: '/items', label: '物品', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
    { to: '/drawers', label: '抽屉', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
    { to: '/locations', label: '地点', icon: 'M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z' },
    { to: '/categories', label: '类目', icon: 'M7 7h.01M7 3h5a2 2 0 011.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V5a2 2 0 012-2z' },
    { to: '/scanner', label: '扫码', icon: 'M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 4h2v2h-2v-2zm4-4h2v2h-2v-2zm0 4h2v2h-2v-2zm-4-4h2v2h-2v-2z' },
    { to: '/users', label: '用户', adminOnly: true, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
    { to: '/settings', label: '设置', adminOnly: true, icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z' },
  ];
  return items.filter((item) => !item.adminOnly || authStore.isAdmin);
});

const authStore = useAuthStore();
const themeStore = useThemeStore();
const route = useRoute();
const router = useRouter();
const showMobileMenu = ref(false);

const userInitial = computed(() => (authStore.user?.username || '?').charAt(0).toUpperCase());

const isActive = (item: NavItem) => {
  if (item.exact) return route.path === item.to;
  return route.path === item.to || route.path.startsWith(`${item.to}/`);
};

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
  showMobileMenu.value = false;
};
</script>
