export default function AboutPage() {
  return (
    <section className="panel about-panel">
      <p className="eyebrow">ACERCA DEL PROYECTO</p>
      <h2>Contact Manager</h2>
      <p className="lead">Una agenda de contactos desarrollada como proyecto académico de Code 301.</p>
      <div className="about-grid">
        <div><span className="about-label">Versión</span><strong>2.0</strong></div>
        <div><span className="about-label">Módulos</span><strong>01 y 02</strong></div>
        <div><span className="about-label">Autor</span><strong>Yosidel Huamani Mucha</strong></div>
        <div><span className="about-label">Tecnologías</span><strong>React · Vite · JavaScript</strong></div>
      </div>
      <h3>Funcionalidades</h3>
      <ul className="feature-list">
        <li>Componentes reutilizables y props.</li>
        <li>Estado de React, rutas y navegación.</li>
        <li>Consumo de API REST mediante un Service Layer.</li>
        <li>Formularios controlados y validación touched/dirty.</li>
        <li>Operaciones CRUD: GET, POST, PUT y DELETE.</li>
        <li>Favoritos y preferencias persistidos en localStorage.</li>
      </ul>
    </section>
  );
}
