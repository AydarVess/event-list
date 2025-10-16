<template>
  <form class="event-form" @submit.prevent="onSubmit">
    <div class="event-form__row">
      <label>
        Название
        <input v-model.trim="model.name" type="text" placeholder="Название события" required />
      </label>
    </div>

    <div class="event-form__row">
      <label>
        Дата
        <input v-model="model.date" type="date" required class="event-form__row-date" />
      </label>
    </div>

    <div class="event-form__row">
      <label>
        Время
        <input v-model="model.time" type="time" required class="event-form__row-time" />
      </label>
    </div>

    <div class="event-form__actions">
      <button type="submit">{{ submitLabel }}</button>
      <button type="button" class="event-form__button--ghost" @click="$emit('cancel')">
        Отмена
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import type { EventFormNS } from './types.ts';

const props = defineProps<EventFormNS.Props>();
const emit = defineEmits<{
  (e: 'update:modelValue', value: EventFormNS.EventForm): void;
  (e: 'submit'): void;
  (e: 'cancel'): void;
}>();

const model = reactive<EventFormNS.EventForm>({ ...props.modelValue });

watch(
  () => props.modelValue,
  (v) => Object.assign(model, v),
  { deep: true }
);
watch(model, (v) => emit('update:modelValue', { ...v }), { deep: true });

function onSubmit() {
  emit('submit');
}
</script>

<style scoped>
.event-form {
  --label-col: 140px;
  display: grid;
  gap: 12px;
}

.event-form__row > label {
  display: grid;
  grid-template-columns: var(--label-col) 1fr;
  align-items: center;
  gap: 8px;
}

.event-form__row-date,
.event-form__row-time {
  height: 16px;
}

.event-form input {
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}

.event-form__actions {
  display: flex;
  gap: 8px;
}

.event-form button {
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid #111827;
  background: #111827;
  color: white;
}

.event-form button.event-form__button--ghost {
  background: transparent;
  color: #111827;
  border-color: #111827;
}
</style>
