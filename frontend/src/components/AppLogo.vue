<template>
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="shrink-0">
    <defs>
      <linearGradient :id="`logo-bg-${uid}`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3B82F6" />
        <stop offset="100%" stop-color="#4F46E5" />
      </linearGradient>
      <linearGradient :id="`logo-box-${uid}`" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#3B82F6" />
        <stop offset="100%" stop-color="#4338CA" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="16" :fill="`url(#logo-bg-${uid})`" />
    <path d="M32 10 10 28.5l3.8 4.6L18 29.6V47a5 5 0 0 0 5 5h18a5 5 0 0 0 5-5V29.6l4.2 3.5 3.8-4.6L32 10Z" fill="#fff" />
    <path d="M32 29.5 23 34v10l9 4.5 9-4.5V34l-9-4.5Z" :fill="`url(#logo-box-${uid})`" />
    <path d="M23 34l9 4.5m0 0L41 34m-9 4.5V48.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
  </svg>
</template>

<script setup lang="ts">
const uid = Math.random().toString(36).slice(2, 8);
</script>
