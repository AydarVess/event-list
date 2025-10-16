<template>
  <div class="event-list">
    <header class="event-list__toolbar">
      <input
        class="event-list__search"
        v-model.trim="search"
        type="search"
        placeholder="Поиск по названию"
      />

      <label class="event-list__inline">
        От
        <input type="date" v-model="dateFromInput" class="event-list__inline-date" />
      </label>
      <label class="event-list__inline">
        До
        <input type="date" v-model="dateToInput" class="event-list__inline-date" />
      </label>

      <select v-model="sort">
        <option value="asc">Сначала ранние</option>
        <option value="desc">Сначала поздние</option>
      </select>

      <button class="event-list__button event-list__button--primary" @click="newMode = true">
        + Новое событие
      </button>
    </header>

    <section v-if="newMode" class="event-list__panel">
      <h3>Создать событие</h3>
      <EventForm v-model="newForm" submitLabel="Создать" @submit="create()" @cancel="resetNew()" />
    </section>

    <List>
      <template v-if="view.length === 0">
        <div class="event-list__empty">Ничего не найдено.</div>
      </template>

      <template v-else>
        <Entity v-for="ev in view" :key="ev.id" :event="ev">
          <template #actions>
            <button class="event-list__button" @click="startEdit(ev.id)">Редактировать</button>
            <button class="event-list__button event-list__button--danger" @click="onDelete(ev.id)">
              Удалить
            </button>
          </template>
        </Entity>
      </template>
    </List>

    <section v-if="editId" class="event-list__panel">
      <h3>Редактировать событие</h3>
      <EventForm
        v-model="editForm"
        submitLabel="Сохранить"
        @submit="saveEdit()"
        @cancel="cancelEdit()"
      />
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import List from '../../components/list/list.vue';
import Entity from '../../components/entity/entity.vue';
import EventForm from '../../components/event-form/event-form.vue';
import { useEvents } from '../../composables/use-events.ts';

const {
  view,
  search,
  sort,
  dateFrom,
  dateTo,
  createFromForm,
  updateFromForm,
  remove,
  toFormModel,
} = useEvents();

const newMode = ref(false);
const newForm = ref(toFormModel());

function create() {
  createFromForm(newForm.value);
  resetNew();
}
function resetNew() {
  newMode.value = false;
  newForm.value = toFormModel();
}

const editId = ref<string | null>(null);
const editForm = ref(toFormModel());

function startEdit(id: string) {
  const ev = view.value.find((e) => e.id === id);
  if (!ev) return;
  editId.value = id;
  editForm.value = toFormModel(ev);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function saveEdit() {
  if (!editId.value) return;
  updateFromForm(editId.value, editForm.value);
  editId.value = null;
}
function cancelEdit() {
  editId.value = null;
}
function onDelete(id: string) {
  if (confirm('Удалить событие?')) remove(id);
}

const dateFromInput = ref<string | ''>('');
const dateToInput = ref<string | ''>('');

watch(dateFromInput, (v) => {
  dateFrom.value = v ? new Date(v + 'T00:00:00').toISOString() : null;
});
watch(dateToInput, (v) => {
  dateTo.value = v ? new Date(v + 'T23:59:59').toISOString() : null;
});
</script>

<style scoped>
.event-list {
  display: grid;
  gap: 16px;
  max-width: 840px;
  margin: 0 auto;
  padding: 16px;
}

.event-list__toolbar {
  display: grid;
  grid-template-columns: 1fr repeat(2, max-content) max-content max-content;
  gap: 10px;
  align-items: end;
}

.event-list__search {
  width: 100%;
}

.event-list__inline {
  display: grid;
  gap: 4px;
  font-size: 12px;
  color: #374151;
}

.event-list__inline-date {
  height: 20px;
}

.event-list__toolbar select,
.event-list__toolbar input,
.event-list__toolbar button {
  height: 36px;
}

.event-list__button {
  padding: 6px 10px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
}

.event-list__button--primary {
  background: #2563eb;
  color: white;
  border: none;
  padding: 0 12px;
  border-radius: 8px;
}

.event-list__panel {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 14px;
  display: grid;
  gap: 12px;
}

.event-list__empty {
  color: #6b7280;
  font-style: italic;
}

.event-list__button--danger {
  border-color: #ef4444;
  color: #b91c1c;
}
</style>
