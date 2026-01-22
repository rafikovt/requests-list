<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="ui-modal" @click.self="handleClose">
        <div class="ui-modal__content">
          <div class="ui-modal__header">
            <h2 class="ui-modal__title">{{ title }}</h2>
            <button class="ui-modal__close" @click="handleClose">&times;</button>
          </div>
          <div class="ui-modal__body">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean;
  title: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const handleClose = () => {
  emit('update:modelValue', false);
};
</script>

<style scoped>
.ui-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.ui-modal__content {
  background-color: white;
  border-radius: 0.75rem;
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.ui-modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e5e7eb;
}

.ui-modal__title {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}

.ui-modal__close {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #6b7280;
  line-height: 1;
  padding: 0;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ui-modal__close:hover {
  color: #374151;
}

.ui-modal__body {
  padding: 1.5rem;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .ui-modal__content,
.modal-leave-active .ui-modal__content {
  transition: transform 0.3s;
}

.modal-enter-from .ui-modal__content,
.modal-leave-to .ui-modal__content {
  transform: scale(0.9);
}
</style>

