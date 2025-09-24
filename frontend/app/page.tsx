import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          E-Signature App
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Sign your contracts digitally with ease
        </p>
        <div className="space-y-4">
          <Link
            href="/contract/1"
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-center block"
          >
            View Contract #1
          </Link>
          <Link
            href="/contract/2"
            className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors duration-200 text-center block"
          >
            View Contract #2
          </Link>
        </div>
      </div>
    </main>
  )
}
