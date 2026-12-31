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

      <div v-else-if="item" class="card">
        <div class="grid grid-cols-1 md:grid-cols-2">
          <!-- 左侧：图片 -->
          <div class="relative flex aspect-square items-center justify-center bg-gray-100 dark:bg-gray-700/40 p-6 md:p-8">
            <img
              v-if="item.has_image || item.image_data || item.image_url"
              :src="getEntityImageUrl('items', item.id)"
              :alt="item.name"
              class="max-h-full max-w-full rounded-xl object-contain shadow-sm"
            />
            <div v-else class="text-center text-gray-400 dark:text-gray-500">
              <svg class="mx-auto h-24 w-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p class="mt-2 text-sm">暂无图片</p>
            </div>
          </div>

          <!-- 右侧：详细信息 -->
          <div class="p-5 sm:p-6 lg:p-8">
            <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="badge" :class="getStatusMeta(item).badgeClass">{{ getStatusMeta(item).text }}</span>
                  <span v-if="item.is_private" class="badge badge-gray">🔒 私人物品</span>
                </div>
                <h1 class="mt-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl lg:text-3xl">{{ item.name }}</h1>
                <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">{{ [item.category_name, item.brand, item.size].filter(Boolean).join(' · ') || '未分类' }}</p>
              </div>
              <button @click="showEditModal = true" class="btn btn-primary btn-sm shrink-0 self-start">
                编辑
              </button>
            </div>

            <div class="mt-5 rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-4">
              <div class="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">描述</div>
              <p class="mt-1.5 text-sm text-gray-800 dark:text-gray-200">{{ item.description || '暂无描述' }}</p>
            </div>

            <div class="mt-4 flex flex-wrap items-center gap-2">
              <span class="text-xs font-medium text-gray-500 dark:text-gray-400">状态操作</span>
              <button
                v-if="(item.status || 'stored') !== 'in_use'"
                @click="markStatus('in_use')"
                class="link-btn link-success"
              >
                标记为使用中
              </button>
              <button
                v-if="(item.status || 'stored') === 'in_use'"
                @click="markStatus('stored')"
                class="link-btn link-neutral"
              >
                放回库存
              </button>
              <button
                v-if="(item.status || 'stored') !== 'discarded'"
                @click="markStatus('discarded')"
                class="link-btn link-warning"
              >
                丢弃
              </button>
              <button
                v-else
                @click="markStatus('stored')"
                class="link-btn link-neutral"
              >
                恢复在库
              </button>
            </div>

            <div class="mt-4 grid grid-cols-2 gap-3">
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">数量</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white">{{ item.quantity }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">购买价格</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white">{{ item.purchase_price ? `¥${item.purchase_price}` : '-' }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">类目</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white truncate">{{ item.category_name || '-' }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">品牌</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white truncate">{{ item.brand || '-' }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">大小</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white truncate">{{ item.size || '-' }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">地点</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white truncate">{{ item.location_name || '-' }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">抽屉</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white truncate">{{ item.drawer_name || '-' }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">购买日期</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white">{{ item.purchase_date || '-' }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">生产日期</div>
                <div class="mt-0.5 text-sm font-medium text-gray-900 dark:text-white">{{ item.production_date || '-' }}</div>
              </div>
              <div class="rounded-xl border border-gray-100 dark:border-gray-700/70 bg-gray-50/60 dark:bg-gray-700/20 p-3">
                <div class="text-xs text-gray-500 dark:text-gray-400">到期日期</div>
                <div class="mt-0.5 text-sm font-medium" :class="getExpiryClass(item.expiry_date)">{{ item.expiry_date || '-' }}</div>
              </div>
            </div>

            <div class="mt-5 border-t border-gray-100 dark:border-gray-700/70 pt-5">
              <div class="mb-2 text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">二维码</div>
              <QRCodeDisplay v-if="item.id" :itemId="item.id" :itemName="item.name" />
            </div>
          </div>
        </div>
      </div>

      <div v-else class="card empty-state">
        <span class="empty-state-icon">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </span>
        <p class="font-medium text-gray-600 dark:text-gray-300">物品不存在</p>
      </div>

      <!-- 编辑物品弹窗（共享组件） -->
      <ItemFormModal
        :show="showEditModal"
        :item="item"
        @close="showEditModal = false"
        @saved="loadItem"
      />
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Layout from '../components/Layout.vue';
import QRCodeDisplay from '../components/QRCodeDisplay.vue';
import ItemFormModal from '../components/ItemFormModal.vue';
import { itemApi } from '../api/modules';
import { getEntityImageUrl } from '../utils/image';

const route = useRoute();
const router = useRouter();

const item = ref<any>(null);
const loading = ref(true);
const showEditModal = ref(false);

// 物品状态展示配置
const STATUS_META: Record<string, { text: string; badgeClass: string }> = {
  stored: { text: '在库', badgeClass: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300' },
  in_use: { text: '使用中', badgeClass: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
  discarded: { text: '已丢弃', badgeClass: 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300' },
};

const getStatusMeta = (item: any): { text: string; badgeClass: string } => {
  return STATUS_META[item.status || 'stored'] || STATUS_META.stored!;
};

const getExpiryClass = (expiryDate: string) => {
  if (!expiryDate) return 'text-gray-900 dark:text-gray-100';
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffDays = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays < 0) return 'text-red-600 dark:text-red-400 font-medium';
  if (diffDays <= 30) return 'text-amber-600 dark:text-amber-400 font-medium';
  return 'text-gray-900 dark:text-gray-100';
};

const markStatus = async (status: string) => {
  try {
    await itemApi.updateStatus(item.value.id, status);
    await loadItem();
  } catch (error) {
    console.error('更新状态失败:', error);
    alert('更新状态失败');
  }
};

const loadItem = async () => {
  loading.value = true;
  try {
    const id = route.params.id;
    const qrCode = route.query.qr;

    if (qrCode) {
      // 通过二维码获取物品
      item.value = await itemApi.getByQRCode(qrCode as string);
    } else if (id) {
      // 通过ID获取物品
      item.value = await itemApi.getById(Number(id));
    }
  } catch (error) {
    console.error('加载物品失败:', error);
  } finally {
    loading.value = false;
  }
};

const goBack = () => {
  router.back();
};

onMounted(() => {
  loadItem();
});
</script>
