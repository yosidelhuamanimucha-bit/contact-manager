import { useEffect, useState } from 'react';
import { useContacts } from '@/context/ContactsContext';
import { validateContact } from '@/utils/validation';

const emptyForm = {
  fullname: '',
  phonenumber: '',
  email: '',
  type: 'Amigo',
  isFavorite: false,
};

const emptyTouched = { fullname: false, phonenumber: false, email: false };

export default function ContactForm({ onContactCreated }) {
  const { createContact, toggleFavorite } = useContacts();
  const [formData, setFormData] = useState(emptyForm);
  const [touched, setTouched] = useState(emptyTouched);
  const [dirty, setDirty] = useState({ fullname: false, phonenumber: false, email: false });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!success) return undefined;
    const timeoutId = window.setTimeout(() => setSuccess(false), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [success]);

  const errors = validateContact(formData);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (name in dirty) setDirty((previous) => ({ ...previous, [name]: true }));
    setError(null);
    setSuccess(false);
  }

  function handleBlur(event) {
    const { name } = event.target;
    if (name in touched) setTouched((previous) => ({ ...previous, [name]: true }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({ fullname: true, phonenumber: true, email: true });
    if (Object.values(errors).some(Boolean)) return;

    setIsSaving(true);
    setError(null);
    try {
      const { isFavorite, ...apiData } = formData;
      const created = await createContact({
        ...apiData,
        fullname: apiData.fullname.trim(),
        email: apiData.email.trim(),
        phonenumber: apiData.phonenumber.trim(),
      });

      if (isFavorite && created?.id != null) toggleFavorite(created.id);
      onContactCreated?.(created);
      setFormData(emptyForm);
      setTouched(emptyTouched);
      setDirty({ fullname: false, phonenumber: false, email: false });
      setSuccess(true);
    } catch (submitError) {
      setError(submitError.message || 'No se pudo guardar el contacto.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="panel form-panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">NUEVO REGISTRO</p>
          <h2>➕ Agregar contacto</h2>
        </div>
      </div>

      {success && <div className="alert alert-success" role="status">✅ Contacto guardado exitosamente.</div>}
      {error && <div className="alert alert-error" role="alert">❌ {error}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label className="form-field">
            <span>Nombre completo *</span>
            <input
              id="fullname"
              name="fullname"
              type="text"
              value={formData.fullname}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Ej. Ana García"
              autoComplete="name"
              aria-invalid={Boolean(touched.fullname && errors.fullname)}
              className={touched.fullname ? (errors.fullname ? 'input-invalid' : 'input-valid') : ''}
              disabled={isSaving}
            />
            {touched.fullname && errors.fullname && <small className="field-error">{errors.fullname}</small>}
          </label>

          <label className="form-field">
            <span>Teléfono *</span>
            <input
              id="phonenumber"
              name="phonenumber"
              type="tel"
              value={formData.phonenumber}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="999 888 777"
              autoComplete="tel"
              aria-invalid={Boolean(touched.phonenumber && errors.phonenumber)}
              className={touched.phonenumber ? (errors.phonenumber ? 'input-invalid' : 'input-valid') : ''}
              disabled={isSaving}
            />
            {touched.phonenumber && errors.phonenumber && <small className="field-error">{errors.phonenumber}</small>}
          </label>

          <label className="form-field">
            <span>Email *</span>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              aria-invalid={Boolean(touched.email && errors.email)}
              className={touched.email ? (errors.email ? 'input-invalid' : 'input-valid') : ''}
              disabled={isSaving}
            />
            {touched.email && errors.email && <small className="field-error">{errors.email}</small>}
          </label>

          <label className="form-field">
            <span>Categoría</span>
            <select name="type" value={formData.type} onChange={handleChange} disabled={isSaving}>
              <option>Amigo</option>
              <option>Familia</option>
              <option>Trabajo</option>
              <option>Otro</option>
            </select>
          </label>
        </div>

        {Object.values(dirty).some(Boolean) && (
          <p className="muted small-text">Hay cambios en el formulario; revisa los campos antes de guardar.</p>
        )}

        <label className="checkbox-field">
          <input
            type="checkbox"
            name="isFavorite"
            checked={formData.isFavorite}
            onChange={handleChange}
            disabled={isSaving}
          />
          Marcar como favorito al guardar
        </label>

        <button className="button button-primary form-submit" type="submit" disabled={isSaving}>
          {isSaving ? '⏳ Guardando...' : '💾 Guardar contacto'}
        </button>
      </form>
    </section>
  );
}
