<template>
  <Layout>
    <div class="px-4 sm:px-0">
      <div class="page-header">
        <h1 class="page-title">扫描二维码</h1>
      </div>
      
      <div v-if="loading" class="flex flex-col items-center justify-center py-20 text-gray-500 dark:text-gray-400">
        <div class="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-blue-600 dark:border-gray-700 dark:border-t-blue-400"></div>
        <p class="mt-3 text-sm">加载中...</p>
      </div>

      <div v-else-if="drawer" class="card">
        <div class="card-header">
          <div class="flex items-center gap-3 min-w-0">
            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </span>
            <div class="min-w-0">
              <h2 class="card-title truncate">{{ drawer.name }}</h2>
              <p class="card-subtitle truncate">{{ drawer.description || '无描述' }}</p>
            </div>
          </div>
          <span class="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-gray-100 dark:border-gray-700/60 bg-gray-50 dark:bg-gray-700/30 px-2.5 py-1.5 text-sm text-gray-600 dark:text-gray-300">
            <svg class="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {{ drawer.location_name || '无' }}
          </span>
        </div>

        <div class="card-body">
          <h3 class="mb-3 text-sm font-semibold text-gray-900 dark:text-white">抽屉中的物品（{{ drawer.items?.length || 0 }}）</h3>
          <div v-if="drawer.items && drawer.items.length > 0" class="space-y-2.5">
            <div
              v-for="item in drawer.items"
              :key="item.id"
              class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-4"
            >
              <div class="font-medium text-gray-900 dark:text-white">{{ item.name }}</div>
              <div class="text-sm text-gray-600 dark:text-gray-400 mt-1">{{ item.description || '无描述' }}</div>
              <div class="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span class="badge badge-blue">类目：{{ item.category_name || '无' }}</span>
                <span class="badge badge-gray">数量 ×{{ item.quantity }}</span>
                <span v-if="item.purchase_price" class="badge badge-gray">价格 ¥{{ item.purchase_price }}</span>
                <span v-if="item.expiry_date" class="badge" :class="getExpiryClass(item.expiry_date).includes('red') ? 'badge-red' : getExpiryClass(item.expiry_date).includes('yellow') ? 'badge-yellow' : 'badge-gray'">
                  到期日期：{{ item.expiry_date }}
                </span>
              </div>
            </div>
          </div>
          <div v-else class="empty-state">
            <span class="empty-state-icon">
              <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </span>
            <p class="font-medium text-gray-600 dark:text-gray-300">此抽屉中暂无物品</p>
          </div>
        </div>
      </div>

      <div v-else class="card flex flex-col items-center justify-center p-8 text-center">
        <span class="empty-state-icon !bg-red-50 dark:!bg-red-500/10 !text-red-500">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </span>
        <p class="font-medium text-gray-700 dark:text-gray-200">未找到对应的抽屉</p>
        <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">请确认扫描的二维码是否正确</p>
      </div>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Layout from '../components/Layout.vue';
import { drawerApi, itemApi } from '../api/modules';

const route = useRoute();
const router = useRouter();
const drawer = ref<any>(null);
const loading = ref(true);

const getExpiryClass = (expiryDate: string) => {
  if (!expiryDate) return 'text-gray-500';
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffDays = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'text-red-600 font-medium';
  if (diffDays <= 30) return 'text-yellow-600 font-medium';
  return 'text-gray-500';
};

const loadDrawer = async () => {
  loading.value = true;
  try {
    const qrCode = route.params.qrCode as string;
    
    // 如果是物品二维码，直接跳转到物品详情页
    if (qrCode.startsWith('ITEM-')) {
      router.replace({ name: 'ItemDetail', params: { id: 0 }, query: { qr: qrCode } });
      return;
    }
    
    // 否则作为抽屉二维码处理
    const response = await drawerApi.getByQRCode(qrCode);
    drawer.value = response;
  } catch (error) {
    console.error('加载抽屉失败:', error);
    // 如果抽屉加载失败，尝试作为物品二维码
    try {
      const qrCode = route.params.qrCode as string;
      router.replace({ name: 'ItemDetail', params: { id: 0 }, query: { qr: qrCode } });
      return;
    } catch {
      drawer.value = null;
    }
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadDrawer();
});
</script>
