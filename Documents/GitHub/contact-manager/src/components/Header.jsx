export default function Header() {
  return (
    <header
      style={{
        backgroundColor: 'var(--primary)',
        color: 'white',
        padding: '24px',
        borderRadius: '12px',
        marginBottom: '18px',
        textAlign: 'center',
      }}
    >
      <h1 style={{ margin: 0 }}>📱 Contact Manager</h1>
      <p style={{ margin: '10px 0 0', opacity: 0.95 }}>
        Gestiona tus contactos de forma sencilla
      </p>
    </header>
  );
}
