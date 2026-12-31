<template>
  <div class="w-full">
    <div class="mb-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
      物品（{{ items.length }}）
    </div>
    <div v-if="items.length" class="max-h-32 space-y-1.5 overflow-y-auto scroll-thin pr-1">
      <router-link
        v-for="item in items"
        :key="item.id"
        :to="`/items/${item.id}`"
        class="flex items-center justify-between gap-2 rounded-lg border border-gray-100 dark:border-gray-700/60 bg-white dark:bg-gray-700/40 px-2.5 py-1.5 text-sm text-gray-700 dark:text-gray-200 hover:border-blue-200 dark:hover:border-blue-500/30 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 transition-colors"
        @click.stop
      >
        <span class="truncate">{{ item.name }}</span>
        <span class="shrink-0 rounded-full bg-gray-100 dark:bg-gray-700 px-1.5 text-xs text-gray-500 dark:text-gray-400">×{{ item.quantity }}</span>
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
