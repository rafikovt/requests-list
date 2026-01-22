<template>
  <form class="request-form" @submit.prevent="handleSubmit">
    <UiInput
      v-model="formData.title"
      label="Название заявки"
      placeholder="Введите название"
      required
      :error="errors.title"
    />

    <UiTextarea
      v-model="formData.description"
      label="Описание"
      placeholder="Введите описание заявки"
      required
      :rows="6"
      :error="errors.description"
    />

    <UiSelect
      v-model="formData.category"
      label="Категория"
      :options="categoryOptions"
      placeholder="Выберите категорию"
      required
      :error="errors.category"
    />

    <div class="request-form__actions">
      <UiButton type="submit" variant="primary">
        {{ submitLabel }}
      </UiButton>
      <UiButton v-if="showCancel" variant="secondary" @click="$emit('cancel')">
        Отмена
      </UiButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import { reactive, watch } from 'vue';
import { RequestCategory, type CreateRequestDto } from '@/entities/request';
import { UiInput, UiTextarea, UiSelect, UiButton, type SelectOption } from '@/shared/ui';
import { validateRequired } from '@/shared/lib';

interface Props {
  initialData?: CreateRequestDto;
  submitLabel?: string;
  showCancel?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  submitLabel: 'Создать заявку',
  showCancel: false
});

const emit = defineEmits<{
  submit: [data: CreateRequestDto];
  cancel: [];
}>();

const formData = reactive<CreateRequestDto>({
  title: props.initialData?.title || '',
  description: props.initialData?.description || '',
  category: props.initialData?.category || ('' as RequestCategory)
});

const errors = reactive({
  title: null as string | null,
  description: null as string | null,
  category: null as string | null
});

const categoryOptions: SelectOption[] = [
  { value: RequestCategory.BUG, label: 'Ошибка' },
  { value: RequestCategory.FEATURE, label: 'Новая функция' },
  { value: RequestCategory.SUPPORT, label: 'Поддержка' },
  { value: RequestCategory.OTHER, label: 'Другое' }
];

watch(() => props.initialData, (newData) => {
  if (newData) {
    formData.title = newData.title;
    formData.description = newData.description;
    formData.category = newData.category;
  }
}, { immediate: true });

const validateForm = (): boolean => {
  let isValid = true;

  errors.title = validateRequired(formData.title);
  if (errors.title) isValid = false;

  errors.description = validateRequired(formData.description);
  if (errors.description) isValid = false;

  errors.category = validateRequired(formData.category);
  if (errors.category) isValid = false;

  return isValid;
};

const handleSubmit = () => {
  if (!validateForm()) {
    return;
  }

  emit('submit', { ...formData });
};
</script>

<style scoped>
.request-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.request-form__actions {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}
</style>

