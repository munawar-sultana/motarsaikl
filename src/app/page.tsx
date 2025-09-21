import React from "react";

// Simple Motorcycle Home Page (page.tsx)
// Next.js 15 / TypeScript / src/app/page.tsx

const Home: React.FC = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-900 p-6">
      <h1 className="text-4xl font-bold mb-4">Welcome to Motorcycle World</h1>
      <p className="text-lg text-gray-600 mb-6 text-center max-w-xl">
        Discover the latest motorcycles, stylish rides, and affordable options. Ride with passion and style.
      </p>
      {/* Replace /motorcycle.jpg with your image in public folder */}
      <img
        src="/motorcycle.jpg"
        alt="Motorcycle"
        className="w-full max-w-md rounded-xl shadow-lg mb-6"
      />
      <a
        href="#contact"
        className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
      >
        Contact Us03467266535
      </a>
    </main>
  );
};

export default Home;
