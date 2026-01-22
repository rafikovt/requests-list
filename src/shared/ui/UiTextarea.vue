<template>
  <div class="ui-textarea">
    <label v-if="label" :for="id" class="ui-textarea__label">
      {{ label }}
      <span v-if="required" class="ui-textarea__required">*</span>
    </label>
    <textarea
      :id="id"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :rows="rows"
      :class="['ui-textarea__field', { 'ui-textarea__field--error': error }]"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <span v-if="error" class="ui-textarea__error">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  modelValue: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | null;
  rows?: number;
}>();

defineEmits<{
  'update:modelValue': [value: string];
}>();

const id = computed(() => `textarea-${Math.random().toString(36).substr(2, 9)}`);
</script>

<style scoped>
.ui-textarea {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.ui-textarea__label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

.ui-textarea__required {
  color: #ef4444;
}

.ui-textarea__field {
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.2s;
}

.ui-textarea__field:focus {
  outline: none;
  border-color: #4f46e5;
}

.ui-textarea__field--error {
  border-color: #ef4444;
}

.ui-textarea__error {
  font-size: 0.875rem;
  color: #ef4444;
}
</style>

