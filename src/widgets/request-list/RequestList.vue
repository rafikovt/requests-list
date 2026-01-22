<template>
  <div class="request-list">
    <div v-if="requests.length === 0" class="request-list__empty">
      <p>Нет данных</p>
      <p class="request-list__empty-hint">Создайте свою первую заявку</p>
    </div>
    <div v-else class="request-list__grid">
      <RequestCard
        v-for="request in requests"
        :key="request.id"
        :request="request"
        @click="handleRequestClick"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { type Request } from '@/entities/request';
import RequestCard from '@/features/request-card/RequestCard.vue';

defineProps<{
  requests: Request[];
}>();

const emit = defineEmits<{
  requestClick: [request: Request];
}>();

const handleRequestClick = (request: Request) => {
  emit('requestClick', request);
};
</script>

<style scoped>
.request-list {
  width: 100%;
}

.request-list__empty {
  text-align: center;
  padding: 4rem 2rem;
  color: #6b7280;
}

.request-list__empty p {
  margin: 0;
  font-size: 1.125rem;
}

.request-list__empty-hint {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  color: #9ca3af;
}

.request-list__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}
</style>

