export default function Copyright() {
  const currentYear = new Date().getFullYear();
  return (
    <p className="copyright">
      © {currentYear} Yosidel Huamani Mucha. Proyecto académico Code 301.
    </p>
  );
}
