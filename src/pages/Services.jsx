import { useNavigate } from "react-router-dom";
function Services() {
    const navigate = useNavigate();
    return (
        <div className="bg-gray-50 min-h-screen">

            {/* Page Header */}

            <div className="bg-blue-700 text-white py-16 text-center">

                <h1 className="text-4xl font-bold">
                    Internal Medicine Services
                </h1>

                <p className="mt-4 text-lg">
                    Comprehensive care by M.D. Medicine Specialist
                </p>

            </div>



            {/* Services Section */}

            <div className="max-w-7xl mx-auto px-6 py-16">

                <h2 className="text-3xl font-semibold text-center mb-12">
                    Our Medical Services
                </h2>

                <div className="grid md:grid-cols-3 gap-8">


                    {/* Fever */}

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">

                        <h3 className="text-xl font-semibold mb-3 text-center">
                            Fever & Infection Treatment
                        </h3>

                        <p className="text-gray-600 text-justify">
                            Diagnosis and treatment of viral fever, dengue,
                            malaria, typhoid and other infections.
                        </p>

                    </div>


                    {/* Diabetes */}

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">

                        <h3 className="text-xl font-semibold mb-3 text-center">
                            Diabetes Management
                        </h3>

                        <p className="text-gray-600 text-justify">
                            Complete diabetes care including blood sugar
                            control, lifestyle advice and complication prevention.
                        </p>

                    </div>


                    {/* Hypertension */}

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">

                        <h3 className="text-xl font-semibold mb-3 text-center">
                            Blood Pressure Care
                        </h3>

                        <p className="text-gray-600 text-justify">
                            Diagnosis and long-term treatment of hypertension
                            and heart risk factors.
                        </p>

                    </div>


                    {/* Thyroid */}

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">

                        <h3 className="text-xl font-semibold mb-3 text-center">
                            Thyroid Disorders
                        </h3>

                        <p className="text-gray-600 text-justify">
                            Evaluation and treatment of hypothyroidism,
                            hyperthyroidism and thyroid related problems.
                        </p>

                    </div>


                    {/* Respiratory */}

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">

                        <h3 className="text-xl font-semibold mb-3 text-center">
                            Respiratory Diseases
                        </h3>

                        <p className="text-gray-600 text-justify">
                            Treatment for asthma, bronchitis,
                            pneumonia and other lung conditions.
                        </p>

                    </div>


                    {/* Preventive Health */}

                    <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">

                        <h3 className="text-xl font-semibold mb-3 text-center">
                            Preventive Health Checkup
                        </h3>

                        <p className="text-gray-600 text-justify">
                            Regular health screening, early disease detection
                            and preventive medical care.
                        </p>

                    </div>

                </div>

            </div>



            {/* Consultation Section */}

            <div className="bg-blue-50 py-16">

                <div className="max-w-5xl mx-auto text-center px-6">

                    <h2 className="text-3xl font-bold text-blue-800">
                        Book a Consultation
                    </h2>

                    <p className="mt-4 text-gray-600 ">
                        Consult our experienced M.D. Medicine doctor for accurate
                        diagnosis and effective treatment.
                    </p>

                    <button
                        onClick={() => navigate("/appointment")}
                        className="mt-8 bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 "
                    >
                        Book Appointment
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Services;