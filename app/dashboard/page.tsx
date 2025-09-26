import { redirect } from 'next/navigation';

export default function Dashboard() {
  // Basic dashboard page - redirect or show content
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-center mb-2">Dashboard</h1>
          <p className="text-xl text-center text-gray-300">Welcome to your dashboard.</p>
        </header>
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gray-800 bg-opacity-50 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Recent Activity</h2>
            <p className="text-gray-300">No recent activity.</p>
          </div>
          <div className="bg-gray-800 bg-opacity-50 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Stats</h2>
            <p className="text-gray-300">User stats here.</p>
          </div>
          <div className="bg-gray-800 bg-opacity-50 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Quick Links</h2>
            <ul className="text-gray-300">
              <li><a href="#" className="hover:text-white">Link 1</a></li>
              <li><a href="#" className="hover:text-white">Link 2</a></li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
