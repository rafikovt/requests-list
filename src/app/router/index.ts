import { createRouter, createWebHashHistory } from 'vue-router';
import RequestsPage from '@/pages/requests/RequestsPage.vue';
import CreateRequestPage from '@/pages/create-request/CreateRequestPage.vue';
import RequestDetailPage from '@/pages/request-detail/RequestDetailPage.vue';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      redirect: '/requests'
    },
    {
      path: '/requests',
      name: 'requests',
      component: RequestsPage
    },
    {
      path: '/requests/new',
      name: 'create-request',
      component: CreateRequestPage
    },
    {
      path: '/requests/:id',
      name: 'request-detail',
      component: RequestDetailPage
    }
  ]
});

export default router;

