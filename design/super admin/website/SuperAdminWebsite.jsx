export default function SuperAdminWebsite() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Super Admin</h1>
        <button className="px-4 py-2 bg-orange-500 text-white rounded">Theme</button>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Cards for applications, subscriptions, reports, etc. */}
      </main>
    </div>
  );
}