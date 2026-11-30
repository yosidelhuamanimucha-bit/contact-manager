export default function Copyright() {
  const currentYear = new Date().getFullYear();

  return (
    <p className="copyright">
      © {currentYear} Yosidel Huamani Mucha. Todos los derechos reservados.
    </p>
  );
}
