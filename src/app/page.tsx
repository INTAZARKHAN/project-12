const Home = () => {
  return (
    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
      {/* Left Side Image */}
      <img
        src="/khan.jpg"   // 👈 apni image ka naam yahan change karein
        alt="Banner"
        className="w-full md:w-1/3 rounded-lg shadow-lg"
      />

      {/* Right Side Content */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Website</h1>
        <p className="text-lg text-gray-700 mb-4">
            WE ARE THE MERN STACK DEVELOPERS
        </p>
        <p className="text-md text-gray-600">
          Explore our projects and learn more about what we do!
        </p>
      </div>
    </div>
  );
};

export default Home;
