export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white">

      <div className="w-full max-w-md text-center space-y-6">

        {/* Profile */}
        <div className="space-y-3">
          <img
            src="https://via.placeholder.com/120"
            alt="profile"
            className="w-28 h-28 rounded-full mx-auto border-4 border-white shadow-lg"
          />
          <h1 className="text-3xl font-bold">Likhith M Shetty</h1>
          <p className="text-gray-400">Aspiring Developer 🚀</p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-4 mt-6">

          <a
            href="https://github.com/yourusername"
            target="_blank"
            className="bg-white text-black px-6 py-3 rounded-2xl font-medium hover:scale-105 hover:shadow-lg transition"
          >
            🚀 GitHub
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            className="bg-blue-600 px-6 py-3 rounded-2xl font-medium hover:scale-105 hover:shadow-lg transition"
          >
            💼 LinkedIn
          </a>

          <a
            href="#"
            className="bg-gray-700 px-6 py-3 rounded-2xl font-medium hover:scale-105 hover:shadow-lg transition"
          >
            📂 My Projects
          </a>

        </div>

      </div>
    </main>
  );
}