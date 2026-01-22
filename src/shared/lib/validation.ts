export const validateRequired = (value: string): string | null => {
  if (!value || value.trim().length === 0) {
    return 'Это поле обязательно для заполнения';
  }
  return null;
};

export const validateMinLength = (value: string, minLength: number): string | null => {
  if (value.length < minLength) {
    return `Минимальная длина: ${minLength} символов`;
  }
  return null;
};

