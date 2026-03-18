import { useNavigate } from "react-router-dom";
function Home() {
 const navigate = useNavigate();
    return (

        <div>

            {/* Hero Section */}

            <div className="bg-blue-50 py-20">

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-10">

                    <div>

                        <h1 className="text-5xl font-bold text-blue-800 leading-tight">
                            Quality Healthcare <br /> For Your Family
                        </h1>

                        <p className="mt-6 text-gray-600 text-lg">
                            DivyaJivan Hospital provides modern healthcare with experienced doctor,
                            advanced technology and compassionate care.
                        </p>

                        
                    <button
                        onClick={() => navigate("/appointment")}
                        className="mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 "
                    >
                        Book Appointment
                    </button>

                    </div>

                    <img
                        src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc"
                        className="rounded-xl shadow-lg"
                    />

                </div>

            </div>


            {/* Services Section */}

            {/* Services Section */}

            <div className="py-20 bg-gray-50">

                <h2 className="text-3xl font-bold text-center mb-12">
                    Our Services
                </h2>

                <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-6">

                    {/* Emergency */}

                    <div className="bg-white shadow-lg p-6 rounded-lg text-center hover:shadow-xl transition">

                        <h3 className="text-xl font-semibold mb-3">
                            Emergency Care
                        </h3>

                        <p className="text-gray-600">
                            Immediate medical attention for urgent health conditions.
                        </p>

                    </div>



                    {/* Laboratory */}

                    <div className="bg-white shadow-lg p-6 rounded-lg text-center hover:shadow-xl transition">

                        <h3 className="text-xl font-semibold mb-3">
                            Laboratory
                        </h3>

                        <p className="text-gray-600">
                            Accurate diagnostic testing for better treatment decisions.
                        </p>

                    </div>



                    {/* Pharmacy */}

                    <div className="bg-white shadow-lg p-6 rounded-lg text-center hover:shadow-xl transition">

                        <h3 className="text-xl font-semibold mb-3">
                            Pharmacy
                        </h3>

                        <p className="text-gray-600">
                            Quality medicines available with proper medical guidance.
                        </p>

                    </div>



                    {/* X-Ray */}

                    <div className="bg-white shadow-lg p-6 rounded-lg text-center hover:shadow-xl transition">

                        <h3 className="text-xl font-semibold mb-3">
                            X-Ray
                        </h3>

                        <p className="text-gray-600">
                            Modern digital X-ray facility for accurate diagnosis.
                        </p>

                    </div>

                </div>

            </div>


        </div >

    );
}

export default Home;