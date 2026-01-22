<template>
  <div class="request-detail-page">
    <div v-if="!request" class="request-detail-page__not-found">
      <h1>Заявка не найдена</h1>
      <UiButton variant="primary" @click="router.push('/requests')">
        Вернуться к списку
      </UiButton>
    </div>

    <div v-else class="request-detail-page__content">
      <div class="request-detail-page__header">
        <UiButton variant="secondary" @click="router.push('/requests')">
          ← Назад
        </UiButton>
        <div class="request-detail-page__actions">
          <UiButton variant="primary" @click="showEditModal = true">
            Редактировать заявку
          </UiButton>
          <UiButton variant="danger" @click="handleDelete">
            Удалить заявку
          </UiButton>
        </div>
      </div>

      <div class="request-detail-page__card">
        <div class="request-detail__header">
          <h1 class="request-detail__title">{{ request.title }}</h1>
          <span :class="['request-detail__badge', `request-detail__badge--${request.category}`]">
            {{ getCategoryLabel(request.category) }}
          </span>
        </div>
        
        <p class="request-detail__date">
          Создано: {{ formatDate(request.createdAt) }}
        </p>

        <div class="request-detail__section">
          <h2 class="request-detail__section-title">Описание</h2>
          <p class="request-detail__description">{{ request.description }}</p>
        </div>
      </div>
    </div>

    <UiModal v-model="showEditModal" title="Редактирование заявки">
      <RequestForm
        :initial-data="{
          title: request?.title || '',
          description: request?.description || '',
          category: request?.category || RequestCategory.OTHER
        }"
        submit-label="Сохранить"
        show-cancel
        @submit="handleEdit"
        @cancel="showEditModal = false"
      />
    </UiModal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useRequestStore, RequestCategory, type CreateRequestDto } from '@/entities/request';
import RequestForm from '@/features/request-form/RequestForm.vue';
import { UiButton, UiModal } from '@/shared/ui';
import { formatDate } from '@/shared/lib';

const router = useRouter();
const route = useRoute();
const requestStore = useRequestStore();

const showEditModal = ref(false);

const request = computed(() => {
  const id = route.params.id as string;
  return requestStore.getRequestById(id);
});

const getCategoryLabel = (category: RequestCategory): string => {
  const labels: Record<RequestCategory, string> = {
    [RequestCategory.BUG]: 'Ошибка',
    [RequestCategory.FEATURE]: 'Новая функция',
    [RequestCategory.SUPPORT]: 'Поддержка',
    [RequestCategory.OTHER]: 'Другое'
  };
  return labels[category];
};

const handleEdit = (data: CreateRequestDto) => {
  if (request.value) {
    requestStore.updateRequest(request.value.id, data);
    showEditModal.value = false;
  }
};

const handleDelete = () => {
  if (request.value && confirm('Вы уверены, что хотите удалить эту заявку?')) {
    requestStore.deleteRequest(request.value.id);
    router.push('/requests');
  }
};
</script>

<style scoped>
.request-detail-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.request-detail-page__not-found {
  text-align: center;
  padding: 4rem 2rem;
}

.request-detail-page__not-found h1 {
  margin-bottom: 2rem;
  color: #6b7280;
}

.request-detail-page__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.request-detail-page__actions {
  display: flex;
  gap: 1rem;
}

.request-detail-page__card {
  background-color: white;
  padding: 2.5rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.request-detail__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
  margin-bottom: 1rem;
}

.request-detail__title {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
}

.request-detail__badge {
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
}

.request-detail__badge--bug {
  background-color: #fee2e2;
  color: #991b1b;
}

.request-detail__badge--feature {
  background-color: #dbeafe;
  color: #1e40af;
}

.request-detail__badge--support {
  background-color: #fef3c7;
  color: #92400e;
}

.request-detail__badge--other {
  background-color: #e5e7eb;
  color: #374151;
}

.request-detail__date {
  margin: 0 0 2rem;
  font-size: 0.875rem;
  color: #6b7280;
}

.request-detail__section {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
}

.request-detail__section-title {
  margin: 0 0 1rem;
  font-size: 1.25rem;
  font-weight: 600;
  color: #374151;
}

.request-detail__description {
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
  color: #4b5563;
  white-space: pre-wrap;
}
</style>

