export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-gray-900 via-gray-800 to-black flex flex-col items-center justify-center text-center px-6 text-white">
      <h1 className="text-6xl font-extrabold mb-6 text-yellow-400 drop-shadow-lg">
        🚀 Welcome to My World
      </h1>
      <p className="text-lg max-w-2xl mb-8 text-gray-300">
        یہ ایک dark theme والا home page ہے۔  
        آپ اسے اپنی personal portfolio, business یا کسی بھی modern website کے لیے use کر سکتے ہیں۔
      </p>
      <div className="flex gap-6">
        <a
          href="/about"
          className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg hover:bg-yellow-300 transition"
        >
          About Me
        </a>
        <a
          href="/contact"
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-500 transition"
        >
          Contact
        </a>
      </div>
    </main>
  );
}
