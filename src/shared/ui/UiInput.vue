<template>
  <div class="ui-input">
    <label v-if="label" :for="id" class="ui-input__label">
      {{ label }}
      <span v-if="required" class="ui-input__required">*</span>
    </label>
    <input
      :id="id"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="['ui-input__field', { 'ui-input__field--error': error }]"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <span v-if="error" class="ui-input__error">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  modelValue: string;
  label?: string;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | null;
}>();

defineEmits<{
  'update:modelValue': [value: string];
}>();

const id = computed(() => `input-${Math.random().toString(36).substr(2, 9)}`);
</script>

<style scoped>
.ui-input {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ui-input__label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.ui-input__required {
  color: #ef4444;
}

.ui-input__field {
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.ui-input__field:focus {
  outline: none;
  border-color: #4f46e5;
}

.ui-input__field--error {
  border-color: #ef4444;
}

.ui-input__error {
  font-size: 0.875rem;
  color: #ef4444;
}
</style>

