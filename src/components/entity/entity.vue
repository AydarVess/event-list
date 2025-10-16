<template>
  <div class="entity">
    <div class="entity__main">
      <div class="entity__name">{{ event.name }}</div>
      <div class="entity__datetime">{{ event.datetime }}</div>
    </div>

    <div class="entity__actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { EntityNS } from './types.ts';
defineProps<EntityNS.Props>();
</script>

<style scoped>
.entity {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px 16px;
  padding: 12px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
}

.entity__name {
  font-weight: 600;
}

.entity__datetime {
  color: #6b7280;
}

.entity__actions {
  display: flex;
  gap: 8px;
  align-items: center;
}
</style>
