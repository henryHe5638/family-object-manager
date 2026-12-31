<template>
  <Layout>
    <div class="px-4 sm:px-0">
      <div class="page-header">
        <div>
          <h1 class="page-title">类目管理</h1>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">两级类目：大类（如食品）→ 物品（如大葱）</p>
        </div>
        <button
          v-if="authStore.isAdmin"
          @click="openGroupModal()"
          class="btn btn-success mt-4 sm:mt-0"
        >
          添加大类
        </button>
      </div>

      <!-- 类目分组卡片 -->
      <div class="space-y-5">
        <div
          v-for="group in groups"
          :key="group.id"
          class="card"
        >
          <div class="card-header">
            <div class="flex items-center gap-3 min-w-0">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M7 7h.01M7 3h5a2 2 0 011.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V5a2 2 0 012-2z" />
                </svg>
              </span>
              <div class="min-w-0">
                <h3 class="card-title truncate">{{ group.name }}</h3>
                <p class="mt-0.5 text-sm text-gray-500 dark:text-gray-400 truncate">{{ group.description || '无描述' }}</p>
              </div>
            </div>
            <div class="flex flex-wrap gap-2">
              <button
                @click="openItemModal(group.id)"
                class="btn btn-primary btn-sm"
              >
                新增物品
              </button>
              <button
                v-if="authStore.isAdmin"
                @click="openGroupModal(group)"
                class="btn btn-secondary btn-sm"
              >
                编辑大类
              </button>
              <button
                v-if="authStore.isAdmin"
                @click="deleteGroup(group.id)"
                class="btn btn-danger btn-sm"
              >
                删除大类
              </button>
            </div>
          </div>

          <div class="card-body !py-4 sm:!py-5">
            <div v-if="group.items && group.items.length > 0" class="flex flex-wrap gap-2">
              <div
                v-for="item in group.items"
                :key="item.id"
                class="group inline-flex items-center gap-1 rounded-full border border-blue-100 dark:border-blue-500/20 bg-blue-50 dark:bg-blue-500/10 pl-3 pr-1.5 py-1 text-sm font-medium text-blue-700 dark:text-blue-300 transition-colors hover:bg-blue-100/70 dark:hover:bg-blue-500/20"
              >
                <span>{{ item.name }}</span>
                <button
                  @click="openItemModal(group.id, item)"
                  class="rounded-full p-1 text-blue-500 dark:text-blue-400 hover:bg-white/70 dark:hover:bg-gray-800/60 opacity-0 group-hover:opacity-100 focus:opacity-100 transition"
                  title="编辑物品"
                >
                  <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536M9 13l6.5-6.5a2.5 2.5 0 013.536 3.536L12.536 16.536 8 18l1.464-4.464z" />
                  </svg>
                </button>
                <button
                  @click="deleteItem(item.id)"
                  class="rounded-full p-1 text-red-500 dark:text-red-400 hover:bg-white/70 dark:hover:bg-gray-800/60 opacity-0 group-hover:opacity-100 focus:opacity-100 transition"
                  title="删除物品"
                >
                  <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div v-else class="py-3 text-center text-sm text-gray-400 dark:text-gray-500">
              此大类下暂无物品类目，点击上方“新增物品”按钮添加
            </div>
          </div>
        </div>

        <div v-if="groups.length === 0" class="card empty-state">
          <span class="empty-state-icon">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M7 7h.01M7 3h5a2 2 0 011.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V5a2 2 0 012-2z" />
            </svg>
          </span>
          <p class="font-medium text-gray-600 dark:text-gray-300">暂无类目数据</p>
          <p class="mt-1 text-xs text-gray-400 dark:text-gray-500">点击右上角「添加大类」开始创建</p>
        </div>
      </div>

      <!-- 添加/编辑大类弹窗 -->
      <BaseModal
        :show="showGroupModal"
        :title="editingGroup ? '编辑大类' : '添加大类'"
        max-width="max-w-md"
        @close="closeGroupModal"
      >
        <form @submit.prevent="saveGroup" class="space-y-4">
          <div>
            <label class="form-label">大类名称 *</label>
            <input
              v-model="groupForm.name"
              required
              class="input mt-1"
              placeholder="如: 食品🍎"
            >
          </div>
          <div>
            <label class="form-label">描述</label>
            <textarea
              v-model="groupForm.description"
              rows="3"
              class="input mt-1"
              placeholder="大类的简单描述"
            ></textarea>
          </div>
          <div class="flex justify-end space-x-3 mt-4">
            <button
              type="button"
              @click="closeGroupModal"
              class="btn btn-secondary"
            >
              取消
            </button>
            <button
              type="submit"
              class="btn btn-primary"
            >
              保存
            </button>
          </div>
        </form>
      </BaseModal>

      <!-- 添加/编辑物品类目弹窗 -->
      <BaseModal
        :show="showItemModal"
        :title="editingItem ? '编辑物品类目' : '添加物品类目'"
        max-width="max-w-md"
        @close="closeItemModal"
      >
        <form @submit.prevent="saveItem" class="space-y-4">
          <div>
            <label class="form-label">选择大类 *</label>
            <select
              v-model="itemForm.group_id"
              required
              class="input mt-1"
            >
              <option :value="null">请选择大类</option>
              <option v-for="group in groups" :key="group.id" :value="group.id">{{ group.name }}</option>
            </select>
          </div>
          <div>
            <label class="form-label">物品名称 *</label>
            <input
              v-model="itemForm.name"
              required
              class="input mt-1"
              placeholder="如: 大葱"
            >
          </div>
          <div>
            <label class="form-label">描述</label>
            <textarea
              v-model="itemForm.description"
              rows="3"
              class="input mt-1"
              placeholder="物品的简单描述"
            ></textarea>
          </div>
          <div class="flex justify-end space-x-3 mt-4">
            <button
              type="button"
              @click="closeItemModal"
              class="btn btn-secondary"
            >
              取消
            </button>
            <button
              type="submit"
              class="btn btn-primary"
            >
              保存
            </button>
          </div>
        </form>
      </BaseModal>

      <!-- 确认删除对话框 -->
      <ConfirmDialog
        ref="confirmDialog"
        :title="deleteTarget === 'group' ? '删除大类' : '删除物品类目'"
        :message="deleteTarget === 'group' ? '确定要删除这个大类吗？删除后会同时删除其下的所有物品类目，此操作无法撤销！' : '确定要删除这个物品类目吗？此操作无法撤销！'"
        type="danger"
        @confirm="confirmDelete"
      />
    </div>
  </Layout>
</template>

<script setup lang="ts">
import { ref, onMounted, reactive } from 'vue';
import Layout from '../components/Layout.vue';
import BaseModal from '../components/BaseModal.vue';
import { categoryApi } from '../api/modules';
import { useAuthStore } from '../stores/auth';
import ConfirmDialog from '../components/ConfirmDialog.vue';

const authStore = useAuthStore();
const groups = ref<any[]>([]);
const showGroupModal = ref(false);
const showItemModal = ref(false);
const editingGroup = ref<any>(null);
const editingItem = ref<any>(null);
const confirmDialog = ref<InstanceType<typeof ConfirmDialog>>();
const deletingId = ref<number | null>(null);
const deleteTarget = ref<'group' | 'item'>('group');

const groupForm = reactive({
  name: '',
  description: '',
});

const itemForm = reactive({
  group_id: null as number | null,
  name: '',
  description: '',
});

const loadGroups = async () => {
  try {
    const response = await categoryApi.getGroups();
    const data = response.data || response;
    // 为每个组加载其物品
    for (const group of data) {
      const items = await categoryApi.getGroupItems(group.id);
      group.items = items.data || items;
    }
    groups.value = data;
  } catch (error) {
    console.error('加载类目失败:', error);
  }
};

// 大类管理
const openGroupModal = (group?: any) => {
  if (group) {
    editingGroup.value = group;
    groupForm.name = group.name;
    groupForm.description = group.description || '';
  } else {
    editingGroup.value = null;
    groupForm.name = '';
    groupForm.description = '';
  }
  showGroupModal.value = true;
};

const closeGroupModal = () => {
  showGroupModal.value = false;
  editingGroup.value = null;
  groupForm.name = '';
  groupForm.description = '';
};

const saveGroup = async () => {
  try {
    if (editingGroup.value) {
      await categoryApi.updateGroup(editingGroup.value.id, groupForm);
    } else {
      await categoryApi.createGroup(groupForm);
    }
    await loadGroups();
    closeGroupModal();
  } catch (error: any) {
    console.error('保存大类失败:', error);
    alert(error.response?.data?.error || '保存大类失败');
  }
};

const deleteGroup = async (id: number) => {
  deletingId.value = id;
  deleteTarget.value = 'group';
  confirmDialog.value?.show();
};

const deleteItem = async (id: number) => {
  deletingId.value = id;
  deleteTarget.value = 'item';
  confirmDialog.value?.show();
};

const confirmDelete = async () => {
  if (!deletingId.value) return;
  
  try {
    if (deleteTarget.value === 'group') {
      await categoryApi.deleteGroup(deletingId.value);
    } else {
      await categoryApi.deleteItem(deletingId.value);
    }
    await loadGroups();
    deletingId.value = null;
  } catch (error: any) {
    console.error('删除失败:', error);
    alert(error.response?.data?.error || '删除失败');
  }
};

// 物品类目管理
const openItemModal = (groupId?: number, item?: any) => {
  if (item) {
    editingItem.value = item;
    itemForm.group_id = item.group_id;
    itemForm.name = item.name;
    itemForm.description = item.description || '';
  } else {
    editingItem.value = null;
    itemForm.group_id = groupId || null;
    itemForm.name = '';
    itemForm.description = '';
  }
  showItemModal.value = true;
};

const closeItemModal = () => {
  showItemModal.value = false;
  editingItem.value = null;
  itemForm.group_id = null;
  itemForm.name = '';
  itemForm.description = '';
};

const saveItem = async () => {
  try {
    if (editingItem.value) {
      await categoryApi.updateItem(editingItem.value.id, itemForm);
    } else {
      await categoryApi.createItem(itemForm);
    }
    await loadGroups();
    closeItemModal();
  } catch (error: any) {
    console.error('保存物品类目失败:', error);
    alert(error.response?.data?.error || '保存物品类目失败');
  }
};

onMounted(() => {
  loadGroups();
});
</script>
