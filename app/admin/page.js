export default function AdminPage() {
  return (
    <div className="p-10">
      <h1 className="text-5xl font-bold">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-5 mt-10">
        <div className="bg-black text-white p-10 rounded-xl">
          Products
        </div>

        <div className="bg-orange-500 text-white p-10 rounded-xl">
          Orders
        </div>

        <div className="bg-gray-800 text-white p-10 rounded-xl">
          Users
        </div>
      </div>
    </div>
  )
}
