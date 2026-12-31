<template>
  <Layout>
    <div class="px-4 sm:px-0">
      <!-- 返回按钮 -->
      <button @click="goBack" class="mb-4 -ml-2 btn btn-ghost">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        返回
      </button>

      <div v-if="loading" class="flex flex-col items-center justify-center py-20 text-gray-500 dark:text-gray-400">
        <div class="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-blue-600 dark:border-gray-700 dark:border-t-blue-400"></div>
        <p class="mt-3 text-sm">加载中...</p>
      </div>

      <div v-else-if="location" class="space-y-5">
        <!-- 地点信息卡片 -->
        <div class="card">
          <div class="card-header">
            <div class="flex items-center gap-3 min-w-0">
              <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-sm">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </span>
              <div class="min-w-0">
                <h1 class="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white truncate">{{ location.name }}</h1>
                <p v-if="location.description" class="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{{ location.description }}</p>
              </div>
            </div>
            <router-link :to="`/locations`" class="btn btn-secondary btn-sm shrink-0 self-start sm:self-auto">
              全部地点
            </router-link>
          </div>

          <div class="card-body !p-4 sm:!p-5">
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div class="flex items-center gap-3 rounded-xl border border-blue-100 dark:border-blue-500/20 bg-blue-50/60 dark:bg-blue-500/10 p-3 sm:p-4">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300">
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-300">{{ itemCount }}</div>
                  <div class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">物品数量</div>
                </div>
              </div>
              <div class="flex items-center gap-3 rounded-xl border border-emerald-100 dark:border-emerald-500/20 bg-emerald-50/60 dark:bg-emerald-500/10 p-3 sm:p-4">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xl sm:text-2xl font-bold text-emerald-600 dark:text-emerald-300">{{ drawerCount }}</div>
                  <div class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">抽屉数量</div>
                </div>
              </div>
              <div class="flex items-center gap-3 rounded-xl border border-violet-100 dark:border-violet-500/20 bg-violet-50/60 dark:bg-violet-500/10 p-3 sm:p-4">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300">
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xl sm:text-2xl font-bold text-violet-600 dark:text-violet-300">{{ totalValue }}</div>
                  <div class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">总价值</div>
                </div>
              </div>
              <div class="flex items-center gap-3 rounded-xl border border-amber-100 dark:border-amber-500/20 bg-amber-50/60 dark:bg-amber-500/10 p-3 sm:p-4">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300">
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <div class="min-w-0">
                  <div class="text-xl sm:text-2xl font-bold text-amber-600 dark:text-amber-300">{{ expiringCount }}</div>
                  <div class="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">即将过期</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 抽屉列表 -->
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">该地点的抽屉</h2>
              <p class="card-subtitle">共 {{ drawerCount }} 个抽屉</p>
            </div>
          </div>
          <div class="card-body">
            <div v-if="drawers.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              <router-link
                v-for="drawer in drawers"
                :key="drawer.id"
                :to="`/drawers/${drawer.id}`"
                class="group rounded-xl border border-gray-200/80 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3 hover:border-blue-300 dark:hover:border-blue-500/40 hover:bg-white dark:hover:bg-gray-700/40 hover:shadow-sm hover:-translate-y-0.5 transition-all duration-200"
              >
                <div v-if="drawer.has_image || drawer.image_url" class="thumb-box aspect-square rounded-lg mb-3 bg-white dark:bg-gray-800">
                  <img :src="getEntityImageUrl('drawers', drawer.id)" :alt="drawer.name" loading="lazy" decoding="async" class="w-full h-full object-contain p-1.5 group-hover:scale-105 transition-transform duration-200" />
                </div>
                <div v-else class="thumb-box aspect-square rounded-lg mb-3">
                  <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <h3 class="font-medium text-gray-900 dark:text-white text-sm truncate">{{ drawer.name }}</h3>
                <p v-if="drawer.description" class="text-xs text-gray-500 dark:text-gray-400 truncate mt-1">{{ drawer.description }}</p>
              </router-link>
            </div>
            <div v-else class="empty-state !py-10">
              <span class="empty-state-icon">
                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </span>
              <p class="font-medium text-gray-600 dark:text-gray-300">该地点暂无抽屉</p>
            </div>
          </div>
        </div>

        <!-- 物品列表 -->
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">该地点的物品</h2>
              <p class="card-subtitle">共 {{ itemCount }} 件物品</p>
            </div>
          </div>
          <div class="card-body">
            <div v-if="items.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              <router-link
                v-for="item in items"
                :key="item.id"
                :to="`/items/${item.id}`"
                class="group rounded-xl border border-gray-200/80 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 overflow-hidden hover:border-blue-300 dark:hover:border-blue-500/40 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <div v-if="item.has_image || item.image_url" class="thumb-box aspect-square bg-white dark:bg-gray-800">
                  <img :src="getEntityImageUrl('items', item.id)" :alt="item.name" loading="lazy" decoding="async" class="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-200" />
                </div>
                <div v-else class="thumb-box aspect-square">
                  <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div class="p-3">
                  <h3 class="font-medium text-gray-900 dark:text-white text-sm truncate">{{ item.name }}</h3>
                  <p class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ item.category_name || '-' }}</p>
                  <div class="mt-2 flex items-center justify-between text-xs">
                    <span class="text-gray-600 dark:text-gray-400">x{{ item.quantity }}</span>
                    <span v-if="item.purchase_price" class="text-blue-600 dark:text-blue-400 font-medium">¥{{ item.purchase_price }}</span>
                  </div>
                  <div v-if="item.expiry_date" class="mt-1 text-xs" :class="getExpiryClass(item.expiry_date)">
                    {{ item.expiry_date }}
                  </div>
                </div>
              </router-link>
            </div>
            <div v-else class="empty-state !py-10">
              <span class="empty-state-icon">
                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </span>
              <p class="font-medium text-gray-600 dark:text-gray-300">该地点暂无物品</p>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="card empty-state">
        <span class="empty-state-icon">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </span>
        <p class="font-medium text-gray-600 dark:text-gray-300">地点不存在</p>
      </div>
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Layout from '../components/Layout.vue';
import { locationApi, itemApi, drawerApi } from '../api/modules';
import { getEntityImageUrl } from '../utils/image';

const route = useRoute();
const router = useRouter();

const location = ref<any>(null);
const items = ref<any[]>([]);
const drawers = ref<any[]>([]);
const loading = ref(true);

const itemCount = computed(() => items.value.length);
const drawerCount = computed(() => drawers.value.length);
const totalValue = computed(() => {
  const total = items.value.reduce((sum: number, item: any) => sum + (item.purchase_price || 0) * (item.quantity || 1), 0);
  return `¥${total.toFixed(2)}`;
});
const expiringCount = computed(() => {
  const today = new Date();
  const thirtyDaysLater = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
  return items.value.filter((item: any) => {
    if (!item.expiry_date) return false;
    const expiry = new Date(item.expiry_date);
    return expiry >= today && expiry <= thirtyDaysLater;
  }).length;
});

const getExpiryClass = (expiryDate: string) => {
  if (!expiryDate) return 'text-gray-500';
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffDays = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 'text-red-600 font-medium';
  if (diffDays <= 30) return 'text-yellow-600 font-medium';
  return 'text-gray-500';
};

const loadData = async () => {
  loading.value = true;
  try {
    const id = Number(route.params.id);
    
    const [locationRes, allItems, allDrawers] = await Promise.all([
      locationApi.getById(id),
      itemApi.getAll(),
      drawerApi.getAll(),
    ]);
    location.value = locationRes.data || locationRes;

    const itemsData = allItems.data || allItems;
    items.value = itemsData.filter((item: any) => item.location_id === id);

    const drawersData = allDrawers.data || allDrawers;
    drawers.value = drawersData.filter((drawer: any) => drawer.location_id === id);
    
  } catch (error) {
    console.error('加载数据失败:', error);
  } finally {
    loading.value = false;
  }
};


const goBack = () => {
  router.back();
};

onMounted(() => {
  loadData();
});
</script>
