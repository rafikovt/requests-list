<template>
  <div class="ui-select">
    <label v-if="label" :for="id" class="ui-select__label">
      {{ label }}
      <span v-if="required" class="ui-select__required">*</span>
    </label>
    <select
      :id="id"
      :value="modelValue"
      :disabled="disabled"
      :class="['ui-select__field', { 'ui-select__field--error': error }]"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option value="" disabled>{{ placeholder || 'Выберите значение' }}</option>
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <span v-if="error" class="ui-select__error">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

export interface SelectOption {
  value: string;
  label: string;
}

const props = defineProps<{
  modelValue: string;
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | null;
}>();

defineEmits<{
  'update:modelValue': [value: string];
}>();

const id = computed(() => `select-${Math.random().toString(36).substr(2, 9)}`);
</script>

<style scoped>
.ui-select {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ui-select__label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.ui-select__required {
  color: #ef4444;
}

.ui-select__field {
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  background-color: white;
  cursor: pointer;
  transition: border-color 0.2s;
}

.ui-select__field:focus {
  outline: none;
  border-color: #4f46e5;
}

.ui-select__field--error {
  border-color: #ef4444;
}

.ui-select__error {
  font-size: 0.875rem;
  color: #ef4444;
}
</style>

