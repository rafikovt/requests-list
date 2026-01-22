<template>
  <div class="request-card" @click="handleClick">
    <div class="request-card__header">
      <h3 class="request-card__title">{{ request.title }}</h3>
      <span :class="['request-card__badge', `request-card__badge--${request.category}`]">
        {{ getCategoryLabel(request.category) }}
      </span>
    </div>
    <p class="request-card__date">{{ formatShortDate(request.createdAt) }}</p>
  </div>
</template>

<script setup lang="ts">
import { type Request, RequestCategory } from '@/entities/request';
import { formatShortDate } from '@/shared/lib';

const props = defineProps<{
  request: Request;
}>();

const emit = defineEmits<{
  click: [request: Request];
}>();

const handleClick = () => {
  emit('click', props.request);
};

const getCategoryLabel = (category: RequestCategory): string => {
  const labels: Record<RequestCategory, string> = {
    [RequestCategory.BUG]: 'Ошибка',
    [RequestCategory.FEATURE]: 'Функция',
    [RequestCategory.SUPPORT]: 'Поддержка',
    [RequestCategory.OTHER]: 'Другое'
  };
  return labels[category];
};
</script>

<style scoped>
.request-card {
  padding: 1.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}

.request-card:hover {
  border-color: #4f46e5;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.request-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.request-card__title {
  margin: 0;
  font-size: 1.125rem;
  font-weight: 600;
  color: #111827;
}

.request-card__badge {
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
  white-space: nowrap;
}

.request-card__badge--bug {
  background-color: #fee2e2;
  color: #991b1b;
}

.request-card__badge--feature {
  background-color: #dbeafe;
  color: #1e40af;
}

.request-card__badge--support {
  background-color: #fef3c7;
  color: #92400e;
}

.request-card__badge--other {
  background-color: #e5e7eb;
  color: #374151;
}

.request-card__date {
  margin: 0;
  font-size: 0.875rem;
  color: #6b7280;
}
</style>

