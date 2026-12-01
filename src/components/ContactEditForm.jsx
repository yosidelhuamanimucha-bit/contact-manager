import { useEffect, useMemo, useState } from 'react';
import { useContacts } from '@/context/ContactsContext';
import { validateContact } from '@/utils/validation';

const touchedAll = { fullname: true, phonenumber: true, email: true };

export default function ContactEditForm({ contact, onContactUpdated, onCancel }) {
  const { updateContact } = useContacts();
  const [formData, setFormData] = useState({ fullname: '', phonenumber: '', email: '', type: 'Amigo' });
  const [touched, setTouched] = useState({ fullname: false, phonenumber: false, email: false });
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!contact) return;
    setFormData({
      fullname: contact.fullname ?? '',
      phonenumber: contact.phonenumber ?? '',
      email: contact.email ?? '',
      type: contact.type ?? 'Amigo',
    });
    setTouched({ fullname: false, phonenumber: false, email: false });
    setError(null);
  }, [contact]);

  const errors = validateContact(formData);
  const hasChanges = useMemo(() => {
    if (!contact) return false;
    return JSON.stringify(formData) !== JSON.stringify({
      fullname: contact.fullname ?? '',
      phonenumber: contact.phonenumber ?? '',
      email: contact.email ?? '',
      type: contact.type ?? 'Amigo',
    });
  }, [formData, contact]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
    setError(null);
  }

  function handleBlur(event) {
    const { name } = event.target;
    if (name in touched) setTouched((previous) => ({ ...previous, [name]: true }));
  }

  function handleCancel() {
    if (hasChanges && !window.confirm('¿Descartar cambios sin guardar?')) return;
    onCancel?.();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched(touchedAll);
    if (Object.values(errors).some(Boolean)) return;

    setIsSaving(true);
    setError(null);
    try {
      const updated = await updateContact(contact.id, {
        fullname: formData.fullname.trim(),
        phonenumber: formData.phonenumber.trim(),
        email: formData.email.trim(),
        type: formData.type,
      });
      onContactUpdated?.(updated);
    } catch (submitError) {
      setError(submitError.message || 'No se pudo actualizar el contacto.');
    } finally {
      setIsSaving(false);
    }
  }

  if (!contact) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) handleCancel(); }}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="edit-contact-title">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">ACTUALIZAR INFORMACIÓN</p>
            <h2 id="edit-contact-title">✏️ Editar contacto</h2>
          </div>
          <button className="icon-button" type="button" onClick={handleCancel} aria-label="Cerrar">✕</button>
        </div>

        {error && <div className="alert alert-error" role="alert">❌ {error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <label className="form-field">
            <span>Nombre completo *</span>
            <input name="fullname" value={formData.fullname} onChange={handleChange} onBlur={handleBlur} disabled={isSaving} className={touched.fullname ? (errors.fullname ? 'input-invalid' : 'input-valid') : ''} />
            {touched.fullname && errors.fullname && <small className="field-error">{errors.fullname}</small>}
          </label>
          <label className="form-field">
            <span>Teléfono *</span>
            <input name="phonenumber" type="tel" value={formData.phonenumber} onChange={handleChange} onBlur={handleBlur} disabled={isSaving} className={touched.phonenumber ? (errors.phonenumber ? 'input-invalid' : 'input-valid') : ''} />
            {touched.phonenumber && errors.phonenumber && <small className="field-error">{errors.phonenumber}</small>}
          </label>
          <label className="form-field">
            <span>Email *</span>
            <input name="email" type="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} disabled={isSaving} className={touched.email ? (errors.email ? 'input-invalid' : 'input-valid') : ''} />
            {touched.email && errors.email && <small className="field-error">{errors.email}</small>}
          </label>
          <label className="form-field">
            <span>Categoría</span>
            <select name="type" value={formData.type} onChange={handleChange} disabled={isSaving}>
              <option>Amigo</option><option>Familia</option><option>Trabajo</option><option>Otro</option>
            </select>
          </label>

          {hasChanges && <p className="muted small-text">Hay cambios sin guardar.</p>}
          <div className="modal-actions">
            <button className="button button-outline" type="button" onClick={handleCancel} disabled={isSaving}>Cancelar</button>
            <button className="button button-primary" type="submit" disabled={isSaving}>
              {isSaving ? '⏳ Guardando...' : '💾 Guardar cambios'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
