export function validateField(fieldName, value) {
  const text = String(value ?? '');

  switch (fieldName) {
    case 'fullname':
      if (!text.trim()) return 'El nombre es requerido.';
      if (text.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres.';
      return '';
    case 'email':
      if (!text.trim()) return 'El email es requerido.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim())) return 'Ingresa un email válido.';
      return '';
    case 'phonenumber':
      if (!text.trim()) return 'El teléfono es requerido.';
      if (!/^\d{9,}$/.test(text.replace(/\D/g, ''))) {
        return 'El teléfono debe tener al menos 9 dígitos.';
      }
      return '';
    default:
      return '';
  }
}

export function validateContact(formData) {
  return {
    fullname: validateField('fullname', formData.fullname),
    email: validateField('email', formData.email),
    phonenumber: validateField('phonenumber', formData.phonenumber),
  };
}
