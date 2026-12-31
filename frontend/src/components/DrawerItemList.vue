<template>
  <div>
    <div class="mb-1 text-xs font-medium text-gray-500 dark:text-gray-400">
      物品（{{ items.length }}）
    </div>
    <div v-if="items.length" class="max-h-32 space-y-1 overflow-y-auto scroll-thin pr-1">
      <router-link
        v-for="item in items"
        :key="item.id"
        :to="`/items/${item.id}`"
        class="flex items-center justify-between gap-2 rounded bg-gray-50 px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
        @click.stop
      >
        <span class="truncate">{{ item.name }}</span>
        <span class="shrink-0 text-xs text-gray-500 dark:text-gray-400">×{{ item.quantity }}</span>
      </router-link>
    </div>
    <div v-else class="text-xs text-gray-400 dark:text-gray-500">暂无物品</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  items: any[];
}>();
</script>
