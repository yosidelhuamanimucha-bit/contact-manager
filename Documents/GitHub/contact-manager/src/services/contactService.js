const API_URL = import.meta.env.VITE_API_URL;
const RETRY_DELAY_MS = 2000;

const sleep = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

function normalizeContact(contact) {
  if (!contact || typeof contact !== 'object') return null;

  const id = contact.id ?? contact._id ?? contact.uuid;
  return {
    ...contact,
    id: id == null ? undefined : String(id),
    fullname:
      contact.fullname ?? contact.fullName ?? contact.name ?? 'Contacto sin nombre',
    phonenumber:
      contact.phonenumber ?? contact.phoneNumber ?? contact.phone ?? '',
    email: contact.email ?? '',
    type: contact.type ?? contact.role ?? 'Sin categoría',
  };
}

function extractContactArray(payload) {
  if (Array.isArray(payload)) return payload;

  const candidates = [
    payload?.contacts,
    payload?.data,
    payload?.data?.contacts,
    payload?.body,
    payload?.body?.contacts,
    payload?.results,
  ];

  return candidates.find(Array.isArray) ?? null;
}

async function readResponseBody(response) {
  if (response.status === 204) return null;

  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

function unwrapContact(payload) {
  if (!payload || typeof payload !== 'object') return null;
  return payload.contact ?? payload.data ?? payload.body ?? payload;
}

function isRetryable(error) {
  return error?.name === 'TypeError' || Number(error?.status) >= 500;
}

/**
 * Service Layer para centralizar las operaciones HTTP del Contact Manager.
 * La API indicada en el laboratorio espera fullname, phonenumber, email y type.
 */
class ContactService {
  constructor() {
    this.apiUrl = API_URL;
    this.requestCount = 0;
    this.lastRequestAt = null;
  }

  async request(path = '', options = {}) {
    if (!this.apiUrl) {
      throw new Error('VITE_API_URL no está configurada. Revisa el archivo .env.');
    }

    const normalizedBase = this.apiUrl.replace(/\/$/, '');
    const normalizedPath = path ? `/${String(path).replace(/^\//, '')}` : '';
    this.requestCount += 1;
    this.lastRequestAt = new Date().toISOString();

    let response;
    try {
      response = await fetch(`${normalizedBase}${normalizedPath}`, {
        ...options,
        headers: {
          Accept: 'application/json',
          ...(options.body ? { 'Content-Type': 'application/json' } : {}),
          ...options.headers,
        },
      });
    } catch (error) {
      if (error instanceof TypeError) {
        error.message = error.message || 'Failed to fetch';
      }
      throw error;
    }

    const body = await readResponseBody(response);
    if (!response.ok) {
      const message =
        body?.message ||
        `Error del servidor: ${response.status} ${response.statusText}`;
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }

    return body;
  }

  async fetchContacts() {
    console.info('🌐 Iniciando carga de contactos...');

    // GET es idempotente: si falla por red o servidor, se reintenta una vez.
    for (let attempt = 0; attempt < 2; attempt += 1) {
      try {
        const payload = await this.request('', { method: 'GET' });
        const list = extractContactArray(payload);

        if (!list) {
          throw new Error(
            'La respuesta de la API no contiene una lista de contactos. Revisa el formato en la documentación.',
          );
        }

        const contacts = list.map(normalizeContact).filter(Boolean);
        console.info(`✅ ${contacts.length} contactos cargados exitosamente`);
        return contacts;
      } catch (error) {
        const shouldRetry = attempt === 0 && isRetryable(error);
        if (!shouldRetry) {
          console.error('❌ Error al cargar contactos:', error.message);
          throw error;
        }

        console.warn('⚠️ La carga falló. Se reintentará en 2 segundos...');
        await sleep(RETRY_DELAY_MS);
      }
    }

    return [];
  }

  async createContact(contactData) {
    console.info('🌐 Creando contacto...');
    const payload = await this.request('', {
      method: 'POST',
      body: JSON.stringify(contactData),
    });
    const created = unwrapContact(payload);
    console.info('✅ Solicitud de creación completada:', created ?? contactData);
    return created ? normalizeContact(created) : contactData;
  }

  async updateContact(id, contactData) {
    if (id == null || id === '') throw new Error('No se recibió el ID del contacto.');

    console.info('🌐 Actualizando contacto:', id);
    const payload = await this.request(encodeURIComponent(String(id)), {
      method: 'PUT',
      body: JSON.stringify(contactData),
    });
    const updated = unwrapContact(payload);
    console.info('✅ Solicitud de actualización completada:', updated ?? id);
    return updated ? normalizeContact(updated) : { ...contactData, id: String(id) };
  }

  async deleteContact(id) {
    if (id == null || id === '') throw new Error('No se recibió el ID del contacto.');

    console.info('🗑️ Eliminando contacto:', id);
    await this.request(encodeURIComponent(String(id)), { method: 'DELETE' });
    console.info('✅ Contacto eliminado');
    return true;
  }

  async searchContacts(query, contacts = null) {
    const source = Array.isArray(contacts) ? contacts : await this.fetchContacts();
    const normalizedQuery = String(query ?? '').trim().toLocaleLowerCase('es');
    if (!normalizedQuery) return source;

    return source.filter((contact) =>
      [contact.fullname, contact.phonenumber, contact.email]
        .filter(Boolean)
        .some((value) => String(value).toLocaleLowerCase('es').includes(normalizedQuery)),
    );
  }

  getStats() {
    return {
      requestCount: this.requestCount,
      lastRequestAt: this.lastRequestAt,
      apiUrl: this.apiUrl || 'No configurada',
    };
  }
}

export const contactService = new ContactService();

// Exports funcionales para seguir el formato utilizado en los laboratorios 06–08.
export const fetchContacts = (...args) => contactService.fetchContacts(...args);
export const createContact = (...args) => contactService.createContact(...args);
export const updateContact = (...args) => contactService.updateContact(...args);
export const deleteContact = (...args) => contactService.deleteContact(...args);
export const searchContacts = (...args) => contactService.searchContacts(...args);
export const getStats = (...args) => contactService.getStats(...args);

export function getErrorMessage(error) {
  const message = String(error?.message ?? '');

  if (
    error?.name === 'TypeError' ||
    message.includes('Failed to fetch') ||
    message.includes('NetworkError')
  ) {
    return 'No hay conexión con el servidor. Verifica tu conexión a Internet e inténtalo nuevamente.';
  }
  if (message.includes('404')) return 'El recurso solicitado no existe (404).';
  if (message.includes('500')) return 'El servidor encontró un problema (500). Intenta más tarde.';
  if (message.includes('VITE_API_URL')) return message;
  return message || 'Ocurrió un error inesperado.';
}
