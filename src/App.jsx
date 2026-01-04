export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <div className="flex flex-col md:flex-row justify-between items-center bg-white shadow p-4">
        <h1 className="font-bold text-xl">Tailwind UI</h1>
        <div className="flex flex-col md:flex-row gap-4">
          <a className="hover:text-blue-600 cursor-pointer">Home</a>
          <a className="hover:text-blue-600 cursor-pointer">Features</a>
          <a className="hover:text-blue-600 cursor-pointer">Contact</a>
        </div>
      </div>

      {/* HERO SECTION */}
      <div className="p-10 text-center">
        <h2 className="text-xl md:text-3xl lg:text-5xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 text-transparent bg-clip-text">
          Build Beautiful UIs with Tailwind
        </h2>

        <img
          src="https://picsum.photos/500"
          className="mx-auto mt-6 rounded shadow-lg hover:scale-105 transition duration-300"
        />
      </div>

      {/* BUTTON */}
      <div className="text-center my-6">
        <button className="bg-gray-200 hover:bg-gray-300 active:bg-gray-400 rounded px-6 py-2">
          Click Me
        </button>
      </div>

      {/* LIST */}
      <div className="text-center">
        <ul className="list-disc list-inside pl-5">
          <li className="hover:text-blue-600">Fast</li>
          <li className="hover:text-blue-600">Responsive</li>
          <li className="hover:text-blue-600">Modern</li>
        </ul>
      </div>

      {/* FEATURE CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white p-4 rounded shadow">
            <img src="https://picsum.photos/200" className="rounded mb-3" />
            <h3 className="font-bold">Feature {i}</h3>
            <p className="text-gray-600">This is feature description.</p>
            <button className="mt-3 bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded">
              Read More
            </button>
          </div>
        ))}
      </div>

      {/* TABLE */}
      <div className="p-6">
        <table className="w-full border border-gray-300 bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Role</th>
            </tr>
          </thead>
          <tbody>
            {["Alex", "John", "Sara", "Mike"].map((name, i) => (
              <tr key={i} className="even:bg-gray-100 hover:bg-gray-200">
                <td className="border p-2">{name}</td>
                <td className="border p-2">user@mail.com</td>
                <td className="border p-2">Member</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CONTACT FORM */}
      <div className="p-6">
        <form className="bg-white p-6 rounded shadow max-w-md mx-auto">
          <h3 className="text-xl font-bold mb-4">Contact Us</h3>

          <input
            className="w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Name"
          />
          <input
            className="w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Email"
          />
          <input
            type="password"
            className="w-full border p-2 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Password"
          />

          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 w-full">
            Submit
          </button>
        </form>
      </div>

    </div>
  );
}
