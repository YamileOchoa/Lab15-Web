export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6 text-center text-sm">
        <p>© {new Date().getFullYear()} Mini Marketplace — Desarrollo de Aplicaciones Web Avanzado</p>
        <p className="text-gray-500 mt-1">Backend: Node.js + Express + Sequelize | Frontend: Next.js + Tailwind CSS</p>
      </div>
    </footer>
  );
}
