import Copyright from '@/components/Copyright';

export default function Footer() {
  return (
    <footer className="app-footer">
      <div>
        <strong>Contact Manager</strong>
        <p>Agenda de contactos · React + Vite</p>
        <p className="footer-contact-note">Completa aquí tu correo y teléfono de contacto antes de entregar.</p>
      </div>
      <Copyright />
    </footer>
  );
}
