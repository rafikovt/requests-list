<template>
  <div class="create-request-page">

    <div class="create-request-page__header">
      <h1 class="create-request-page__title">Создание заявки</h1>
    </div>

    <div class="create-request-page__content">
      <RequestForm submit-label="Создать заявку" @submit="handleSubmit" />
      <UiButton variant="secondary" @click="router.push('/requests')">
        ← Назад
      </UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useRequestStore, type CreateRequestDto } from '@/entities/request';
import RequestForm from '@/features/request-form/RequestForm.vue';
import {UiButton} from "@/shared/ui";

const router = useRouter();
const requestStore = useRequestStore();

const handleSubmit = (data: CreateRequestDto) => {
  requestStore.createRequest(data);
  router.push('/requests');
};
</script>

<style scoped>
.create-request-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.create-request-page__header {
  margin-bottom: 2rem;
}

.create-request-page__title {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
}

.create-request-page__content {
  background-color: white;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 2rem;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}
</style>

