<template>
  <div class="list">
    <slot />
  </div>
</template>

<script setup lang="ts"></script>

<style>
.list {
  display: grid;
  gap: 12px;
}
</style>
