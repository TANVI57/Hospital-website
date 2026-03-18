function About() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Header */}

      <div className="bg-blue-700 text-white py-16 text-center">

        <h1 className="text-4xl font-bold">
          About DivyaJivan Hospital
        </h1>

        <p className="mt-4 text-lg">
          Dedicated to providing quality healthcare with compassion
        </p>

      </div>



      {/* About Section */}

      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        <img
          src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
          alt="Hospital"
          className="rounded-xl shadow-lg"
        />

        <div>

          <h2 className="text-3xl font-bold mb-4 text-blue-800">
            Our Mission
          </h2>

          <p className="text-gray-600 mb-4 text-justify">
            DivyaJivan Medical Hospital is committed to providing
            high-quality healthcare services with modern medical
            technology and compassionate care.
          </p>

          <p className="text-gray-600 text-justify">
            Our goal is to improve the health and well-being of our
            patients through accurate diagnosis, effective treatment,
            and preventive healthcare.
          </p>

        </div>

      </div>



      {/* Doctor Section */}

      <div className="bg-white py-16">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-3xl font-bold mb-10">
            Our Specialist
          </h2>

          <div className="bg-gray-100 p-8 rounded-xl shadow max-w-xl mx-auto">

            <h3 className="text-2xl font-semibold">
              Dr. Ashesh Jain
            </h3>

            <p className="text-blue-700 font-medium mt-2">
              M.D. Medicine
            </p>

            <p className="text-gray-600 mt-4">
              Experienced physician specializing in internal medicine,
              diabetes management, hypertension, infections and
              preventive healthcare.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default About;