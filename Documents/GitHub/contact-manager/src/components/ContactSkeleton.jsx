export default function ContactSkeleton() {
  return (
    <article className="contact-skeleton" aria-label="Cargando contacto">
      <div className="skeleton-line skeleton-title" />
      <div className="skeleton-line skeleton-short" />
      <div className="skeleton-line skeleton-medium" />
    </article>
  );
}
