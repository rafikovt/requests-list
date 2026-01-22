<template>
  <button :class="['ui-button', `ui-button--${variant}`]" :disabled="disabled" @click="$emit('click', $event)">
    <slot />
  </button>
</template>

<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}>();

defineEmits<{
  click: [event: MouseEvent];
}>();
</script>

<style scoped>
.ui-button {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.ui-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ui-button--primary {
  background-color: #4f46e5;
  color: white;
}

.ui-button--primary:hover:not(:disabled) {
  background-color: #4338ca;
}

.ui-button--secondary {
  background-color: #e5e7eb;
  color: #374151;
}

.ui-button--secondary:hover:not(:disabled) {
  background-color: #d1d5db;
}

.ui-button--danger {
  background-color: #ef4444;
  color: white;
}

.ui-button--danger:hover:not(:disabled) {
  background-color: #dc2626;
}
</style>

