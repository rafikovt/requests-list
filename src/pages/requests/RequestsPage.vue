<template>
  <div class="requests-page">
    <div class="requests-page__header">
      <h1 class="requests-page__title">Список заявок</h1>
      <UiButton variant="primary" @click="navigateToCreate">
        Создать заявку
      </UiButton>
    </div>

    <RequestList :requests="requestStore.requests" @request-click="handleRequestClick" />
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useRequestStore, type Request } from '@/entities/request';
import RequestList from '@/widgets/request-list/RequestList.vue';
import { UiButton } from '@/shared/ui';

const router = useRouter();
const requestStore = useRequestStore();

const navigateToCreate = () => {
  router.push('/requests/new');
};

const handleRequestClick = (request: Request) => {
  router.push(`/requests/${request.id}`);
};
</script>

<style scoped>
.requests-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.requests-page__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.requests-page__title {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  color: #111827;
}
</style>

