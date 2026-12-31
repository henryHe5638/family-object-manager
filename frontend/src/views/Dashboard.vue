<template>
  <Layout>
    <ExpiryModal ref="expiryModal" />
    <div class="px-4 sm:px-0">
      <div class="page-header">
        <h1 class="page-title">系统概览</h1>
        <router-link to="/scanner" class="btn btn-primary">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13.5 8.5a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"></path>
          </svg>
          扫码识别
        </router-link>
      </div>

      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <router-link
          v-for="card in statCards"
          :key="card.label"
          :to="card.to"
          class="card block transition-shadow hover:shadow-lg"
        >
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg :class="['h-6 w-6', card.iconClass]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="card.icon" />
                </svg>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">{{ card.label }}</dt>
                  <dd :class="['text-lg font-semibold', card.valueClass]">{{ card.value }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </router-link>
      </div>

      <div class="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div class="card p-6">
          <h2 class="text-lg font-medium text-gray-900 dark:text-white mb-4">最近添加的物品</h2>
          <div v-if="recentItems.length > 0" class="max-h-96 space-y-3 overflow-y-auto scroll-thin pr-2">
            <router-link
              v-for="item in recentItems"
              :key="item.id"
              :to="`/items/${item.id}`"
              class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded hover:bg-gray-100 dark:hover:bg-gray-600"
            >
              <div>
                <div class="font-medium text-gray-900 dark:text-white">{{ item.name }}</div>
                <div class="text-sm text-gray-500 dark:text-gray-400">{{ item.category_name || '无类目' }}</div>
              </div>
              <div class="text-sm text-gray-500 dark:text-gray-400">
                {{ formatDate(item.created_at) }}
              </div>
            </router-link>
          </div>
          <div v-else class="text-center py-8 text-gray-500 dark:text-gray-400">
            暂无物品
          </div>
        </div>

        <div class="card p-6">
          <h2 class="text-lg font-medium text-gray-900 dark:text-white mb-4">快速操作</h2>
          <div class="space-y-3">
            <router-link to="/items" class="btn btn-primary w-full">添加物品</router-link>
            <router-link to="/drawers" class="btn btn-success w-full">创建抽屉</router-link>
            <router-link to="/locations" class="btn w-full bg-purple-600 text-white hover:bg-purple-700 focus:ring-purple-500">管理地点</router-link>
          </div>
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

const stats = ref({
  totalItems: 0,
  totalDrawers: 0,
  expiringItems: 0,
  expiredItems: 0,
});

const recentItems = ref<any[]>([]);
const expiryModal = ref();

const statCards = computed(() => [
  {
    label: '物品总数',
    value: stats.value.totalItems,
    to: '/items',
    icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
    iconClass: 'text-gray-400 dark:text-gray-500',
    valueClass: 'text-gray-900 dark:text-white',
  },
  {
    label: '抽屉数量',
    value: stats.value.totalDrawers,
    to: '/drawers',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
    iconClass: 'text-gray-400 dark:text-gray-500',
    valueClass: 'text-gray-900 dark:text-white',
  },
  {
    label: '即将到期',
    value: stats.value.expiringItems,
    to: '/items?expiry=expiring',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    iconClass: 'text-yellow-400',
    valueClass: 'text-yellow-600 dark:text-yellow-400',
  },
  {
    label: '已过期',
    value: stats.value.expiredItems,
    to: '/items?expiry=expired',
    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
    iconClass: 'text-red-400',
    valueClass: 'text-red-600 dark:text-red-400',
  },
]);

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
