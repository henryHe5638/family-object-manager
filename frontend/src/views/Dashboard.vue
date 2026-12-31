<template>
  <Layout>
    <ExpiryModal ref="expiryModal" />

    <!-- 欢迎横幅 -->
    <section class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-700 p-6 sm:p-8 text-white shadow-lg shadow-blue-600/20 mb-6">
      <div class="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl"></div>
      <div class="pointer-events-none absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-indigo-400/30 blur-2xl"></div>
      <div class="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div class="min-w-0">
          <p class="text-sm text-blue-100/90">{{ today }}</p>
          <h1 class="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
            {{ greeting }}，{{ authStore.user?.username || '朋友' }}
          </h1>
          <p class="mt-2 text-sm text-blue-100/90">家里共有 {{ stats.totalItems }} 件物品，{{ stats.totalDrawers }} 个抽屉</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <router-link
            to="/scanner"
            class="inline-flex items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-blue-700 shadow-sm hover:bg-blue-50 transition-colors"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm10 4h2v2h-2v-2zm4-4h2v2h-2v-2zm0 4h2v2h-2v-2zm-4-4h2v2h-2v-2z" />
            </svg>
            扫码识别
          </router-link>
          <router-link
            to="/items"
            class="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition-colors"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            添加物品
          </router-link>
        </div>
      </div>
    </section>

    <!-- 统计卡片 -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-6">
      <router-link
        v-for="card in statCards"
        :key="card.label"
        :to="card.to"
        class="card group block p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
      >
        <div class="flex items-center gap-4">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" :class="card.iconClass">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" :d="card.icon" />
            </svg>
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{{ card.label }}</p>
            <p class="mt-0.5 text-2xl font-bold tracking-tight" :class="card.valueClass">{{ card.value }}</p>
          </div>
          <svg class="h-5 w-5 text-gray-300 dark:text-gray-600 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </router-link>
    </div>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <!-- 最近添加 -->
      <div class="card lg:col-span-2">
        <div class="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-700/70">
          <h2 class="text-base font-semibold text-gray-900 dark:text-white">最近添加的物品</h2>
          <router-link to="/items" class="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
            全部物品
            <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
        <div v-if="recentItems.length > 0" class="max-h-[26rem] space-y-1 overflow-y-auto scroll-thin p-3 sm:p-4">
          <router-link
            v-for="item in recentItems"
            :key="item.id"
            :to="`/items/${item.id}`"
            class="group flex items-center gap-3 rounded-xl p-3 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors"
          >
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              {{ (item.name || '?').charAt(0).toUpperCase() }}
            </span>
            <div class="min-w-0 flex-1">
              <div class="font-medium text-gray-900 dark:text-white truncate">{{ item.name }}</div>
              <div class="text-sm text-gray-500 dark:text-gray-400 truncate">{{ item.category_name || '未分类' }}</div>
            </div>
            <time class="shrink-0 text-xs text-gray-400 dark:text-gray-500">{{ formatDate(item.created_at) }}</time>
            <svg class="h-4 w-4 shrink-0 text-gray-300 dark:text-gray-600 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
        <div v-else class="flex flex-col items-center justify-center py-14 px-4 text-center">
          <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-700 text-gray-400 mb-3">
            <svg class="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </span>
          <p class="text-sm font-medium text-gray-600 dark:text-gray-300">还没有物品</p>
          <p class="mt-1 text-xs text-gray-400 dark:text-gray-500">添加第一件物品，开始整理你的家</p>
        </div>
      </div>

      <!-- 快速操作 -->
      <div class="card">
        <div class="px-5 sm:px-6 py-4 border-b border-gray-100 dark:border-gray-700/70">
          <h2 class="text-base font-semibold text-gray-900 dark:text-white">快速操作</h2>
        </div>
        <div class="p-3 sm:p-4 space-y-2">
          <router-link
            v-for="action in quickActions"
            :key="action.to"
            :to="action.to"
            class="group flex items-center gap-3 rounded-xl p-3 hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors"
          >
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg" :class="action.iconClass">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" :d="action.icon" />
              </svg>
            </span>
            <span class="min-w-0 flex-1">
              <span class="block text-sm font-medium text-gray-900 dark:text-white">{{ action.label }}</span>
              <span class="block text-xs text-gray-500 dark:text-gray-400 truncate">{{ action.desc }}</span>
            </span>
            <svg class="h-4 w-4 shrink-0 text-gray-300 dark:text-gray-600 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </router-link>
        </div>
      </div>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import Layout from '../components/Layout.vue';
import ExpiryModal from '../components/ExpiryModal.vue';
import { dashboardApi } from '../api/modules';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();

const stats = ref({
  totalItems: 0,
  totalDrawers: 0,
  expiringItems: 0,
  expiredItems: 0,
});

const recentItems = ref<any[]>([]);
const expiryModal = ref();

const greeting = computed(() => {
  const hour = new Date().getHours();
  if (hour < 6) return '夜深了';
  if (hour < 12) return '早上好';
  if (hour < 18) return '下午好';
  return '晚上好';
});

const today = new Date().toLocaleDateString('zh-CN', {
  month: 'long',
  day: 'numeric',
  weekday: 'long',
});

const statCards = computed(() => [
  {
    label: '物品总数',
    value: stats.value.totalItems,
    to: '/items',
    icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
    iconClass: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
    valueClass: 'text-gray-900 dark:text-white',
  },
  {
    label: '抽屉数量',
    value: stats.value.totalDrawers,
    to: '/drawers',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    iconClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
    valueClass: 'text-gray-900 dark:text-white',
  },
  {
    label: '即将到期',
    value: stats.value.expiringItems,
    to: '/items?expiry=expiring',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    iconClass: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
    valueClass: 'text-amber-600 dark:text-amber-400',
  },
  {
    label: '已过期',
    value: stats.value.expiredItems,
    to: '/items?expiry=expired',
    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
    iconClass: 'bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400',
    valueClass: 'text-red-600 dark:text-red-400',
  },
]);

const quickActions = [
  {
    to: '/items',
    label: '添加物品',
    desc: '记录一件新物品',
    icon: 'M12 4v16m8-8H4',
    iconClass: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400',
  },
  {
    to: '/drawers',
    label: '创建抽屉',
    desc: '规划收纳空间',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    iconClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400',
  },
  {
    to: '/locations',
    label: '管理地点',
    desc: '维护房间与位置',
    icon: 'M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
    iconClass: 'bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400',
  },
  {
    to: '/categories',
    label: '管理类目',
    desc: '整理物品分类',
    icon: 'M7 7h.01M7 3h5a2 2 0 011.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V5a2 2 0 012-2z',
    iconClass: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400',
  },
];

const formatDate = (date: string) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('zh-CN');
};

const loadDashboardData = async () => {
  try {
    const response = await dashboardApi.getStats();
    const data = response.data || response;
    stats.value = {
      totalItems: data.totalItems,
      totalDrawers: data.totalDrawers,
      expiringItems: data.expiringItems,
      expiredItems: data.expiredItems,
    };
    recentItems.value = data.recentItems || [];
  } catch (error) {
    console.error('加载数据失败:', error);
  }
};

onMounted(() => {
  loadDashboardData();
});
</script>
