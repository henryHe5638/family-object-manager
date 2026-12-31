<template>
  <Layout>
    <div class="px-4 sm:px-0">
      <div class="page-header">
        <h1 class="page-title">地点管理</h1>
        <button @click="openCreateModal" class="btn btn-primary">
          添加地点
        </button>
      </div>

      <!-- 手机端卡片列表 -->
      <div v-if="locations.length > 0" class="sm:hidden space-y-3">
        <div v-for="location in locations" :key="location.id" class="card p-4">
          <router-link :to="`/locations/${location.id}`" class="block min-w-0">
            <div class="flex items-start gap-3">
              <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </span>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-semibold text-gray-900 dark:text-white truncate">{{ location.name }}</span>
                  <span class="text-xs text-gray-400 dark:text-gray-500 shrink-0">{{ formatDate(location.created_at) }}</span>
                </div>
                <p class="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{{ location.description || "-" }}</p>
              </div>
            </div>
          </router-link>
          <div class="flex space-x-2 mt-3">
            <router-link :to="`/locations/${location.id}`" class="btn btn-primary btn-sm flex-1">查看</router-link>
            <button @click="editLocation(location)" class="btn btn-secondary btn-sm flex-1">编辑</button>
            <button @click="showPrintSettings(location)" class="btn btn-secondary btn-sm flex-1">打印</button>
            <button
              v-if="authStore.isAdmin"
              @click="deleteLocation(location.id)"
              class="btn btn-danger btn-sm flex-1"
            >
              删除
            </button>
          </div>
        </div>
      </div>

      <!-- 平板及以上表格 -->
      <div v-if="locations.length > 0" class="card hidden sm:block">
        <div class="table-scroll">
          <table class="data-table">
            <thead class="table-head">
              <tr>
                <th class="th-cell">名称</th>
                <th class="th-cell">描述</th>
                <th class="th-cell">创建时间</th>
                <th class="th-cell">操作</th>
              </tr>
            </thead>
            <tbody class="table-body">
              <tr v-for="location in locations" :key="location.id" class="table-row">
                <td class="cell-title">
                  <router-link :to="`/locations/${location.id}`" class="hover:text-blue-600 dark:hover:text-blue-400">
                    {{ location.name }}
                  </router-link>
                </td>
                <td class="td-cell">{{ location.description || '-' }}</td>
                <td class="td-cell">{{ formatDate(location.created_at) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-center">
                  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-center space-y-1 sm:space-y-0 sm:space-x-2">
                    <router-link :to="`/locations/${location.id}`" class="link-btn link-primary">查看</router-link>
                    <button @click="editLocation(location)" class="link-btn link-neutral">编辑</button>
                    <button @click="showPrintSettings(location)" class="link-btn link-success">打印</button>
                    <button v-if="authStore.isAdmin" @click="deleteLocation(location.id)" class="link-btn link-danger">删除</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-if="locations.length === 0" class="card empty-state">
        <span class="empty-state-icon">
          <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </span>
        <p class="font-medium text-gray-600 dark:text-gray-300">还没有地点</p>
        <p class="mt-1 text-xs text-gray-400 dark:text-gray-500">点击右上角「添加地点」创建第一个地点</p>
      </div>

      <!-- 添加/编辑地点弹窗 -->
      <BaseModal
        :show="showModal"
        :key="modalKey"
        :title="editingLocation ? '编辑地点' : '添加地点'"
        max-width="max-w-md"
        @close="closeModal"
      >
        <form id="location-modal" @submit.prevent="saveLocation" class="space-y-4">
          <div>
            <label class="form-label">名称 *</label>
            <input v-model="form.name" required class="input mt-1">
          </div>
          <div>
            <label class="form-label">描述</label>
            <textarea v-model="form.description" rows="3" class="input mt-1"></textarea>
          </div>
          <div class="flex justify-end space-x-3 mt-4">
            <button type="button" @click="closeModal" class="btn btn-secondary">取消</button>
            <button type="submit" class="btn btn-primary">保存</button>
          </div>
        </form>
      </BaseModal>

      <!-- 确认删除对话框 -->
      <ConfirmDialog
        ref="confirmDialog"
        title="删除地点"
        message="确定要删除这个地点吗？删除后无法恢复。"
        type="danger"
        @confirm="confirmDelete"
      />
      
      <!-- 打印设置模态框 -->
      <PrintQRModal 
        :visible="printModalVisible"
        :qr-code-image="selectedLocationQRCode"
        :title="selectedLocationName"
        @close="closePrintModal"
      />
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive, nextTick } from 'vue';
import Layout from '../components/Layout.vue';
import BaseModal from '../components/BaseModal.vue';
import { locationApi } from '../api/modules';
import { useAuthStore } from '../stores/auth';
import ConfirmDialog from '../components/ConfirmDialog.vue';
import PrintQRModal from '../components/PrintQRModal.vue';

const authStore = useAuthStore();

const locations = ref<any[]>([]);
const showModal = ref(false);
const editingLocation = ref<any>(null);
const modalKey = ref(0); // 用于强制重渲染弹窗
const confirmDialog = ref<InstanceType<typeof ConfirmDialog>>();
const deletingLocationId = ref<number | null>(null);
const printModalVisible = ref(false);
const selectedLocationQRCode = ref('');
const selectedLocationName = ref('');

const form = reactive({
  name: '',
  description: '',
});

const formatDate = (date: string) => {
  if (!date) return '';
  return new Date(date).toLocaleDateString('zh-CN');
};

const loadLocations = async () => {
  try {
    const response = await locationApi.getAll();
    locations.value = response.data || response;
  } catch (error) {
    console.error('加载地点失败:', error);
  }
};

const resetForm = () => {
  form.name = '';
  form.description = '';
};

const openCreateModal = async () => {
  resetForm();
  editingLocation.value = null;
  modalKey.value++; // 强制重渲染弹窗
  showModal.value = true;
  // 强制触发响应式更新
  await nextTick();
  // 确保弹窗DOM元素获得焦点
  setTimeout(() => {
    const firstInput = document.querySelector('#location-modal input');
    if (firstInput) {
      (firstInput as HTMLInputElement).focus();
    }
  }, 50);
};

const closeModal = () => {
  showModal.value = false;
  editingLocation.value = null;
  resetForm();
};

const editLocation = (location: any) => {
  editingLocation.value = location;
  Object.assign(form, {
    name: location.name,
    description: location.description,
  });
  showModal.value = true;
};

const saveLocation = async () => {
  try {
    if (editingLocation.value) {
      await locationApi.update(editingLocation.value.id, form);
    } else {
      await locationApi.create(form);
    }
    await loadLocations();
    closeModal();
  } catch (error) {
    console.error('保存失败:', error);
    alert('保存失败');
  }
};

const deleteLocation = (id: number) => {
  deletingLocationId.value = id;
  confirmDialog.value?.show();
};

const confirmDelete = async () => {
  if (!deletingLocationId.value) return;
  
  try {
    await locationApi.delete(deletingLocationId.value);
    await loadLocations();
    deletingLocationId.value = null;
  } catch (error) {
    console.error('删除失败:', error);
    alert('删除失败');
  }
};

const showPrintSettings = async (location: any) => {
  try {
    const url = location.qrCode || `${window.location.origin}/location/${location.id}`;
    const canvas = document.createElement('canvas');
    const qrcode = (await import('qrcode')).default;
    await qrcode.toCanvas(canvas, url);
    selectedLocationQRCode.value = canvas.toDataURL();
    selectedLocationName.value = location.name;
    printModalVisible.value = true;
  } catch (error) {
    console.error('生成二维码错误:', error);
  }
};

const closePrintModal = () => {
  printModalVisible.value = false;
};

onMounted(() => {
  loadLocations();
});
</script>
