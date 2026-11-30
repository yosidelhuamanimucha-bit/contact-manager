export default function AboutPage() {
  return (
    <section className="content-panel">
      <h2>Acerca de Contact Manager</h2>
      <p>
        Contact Manager es una aplicación académica desarrollada para el módulo
        Code 301. Permite organizar contactos, marcar favoritos, buscar personas
        y consultar los detalles de cada contacto.
      </p>
      <dl className="about-list">
        <div><dt>Versión</dt><dd>1.0</dd></div>
        <div><dt>Módulo</dt><dd>Code 301 · Módulo 1</dd></div>
        <div><dt>Autor</dt><dd>Yosidel Huamani Mucha</dd></div>
        <div><dt>Tecnologías</dt><dd>React, Vite, JavaScript y React Router</dd></div>
      </dl>
    </section>
  );
}
