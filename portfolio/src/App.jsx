import React from 'react'

const images = Array.from({ length: 8 }).map((_, i) => `/assets/photo-${i + 1}.svg`)

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="max-w-6xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-extrabold">My Photos & Drone Videos</h1>
        <p className="mt-2 text-gray-600">A curated portfolio showing aerials and photography.</p>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, idx) => (
            <figure key={idx} className="bg-white rounded-lg shadow overflow-hidden">
              <img src={src} alt={`Photo ${idx + 1}`} className="w-full h-56 object-cover" />
              <figcaption className="p-4 text-sm text-gray-600">Sample caption {idx + 1}</figcaption>
            </figure>
          ))}
        </section>
      </main>

      <footer className="text-center py-8 text-sm text-gray-500">© {new Date().getFullYear()} — Portfolio</footer>
    </div>
  )
}
