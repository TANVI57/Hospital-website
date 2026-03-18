import doctor from "../assets/doctor.png";
import { useNavigate } from "react-router-dom";
function Doctors() {
      const navigate = useNavigate();

    return (
        <div className="bg-gray-50 min-h-screen">

            {/* Header */}

            <div className="bg-blue-700 text-white py-16 text-center">

                <h1 className="text-4xl font-bold">
                    Our Doctor
                </h1>

                <p className="mt-4 text-lg">
                    Meet our experienced medical specialist
                </p>

            </div>



            {/* Doctor Section */}

            <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

                <div className="flex justify-center">

                    <img
                        src={doctor}
                        alt="Dr Ashesh Jain"
                        className="w-64 h-64 object-cover rounded-full shadow-xl border-4 border-white"
                    />

                </div>

                <div>

                    <h2 className="text-3xl font-bold text-blue-800 mb-2">
                        Dr. Ashesh Jain
                    </h2>

                    <p className="text-lg text-gray-700 font-medium mb-4">
                        M.D. Medicine
                    </p>

                    <p className="text-gray-600 mb-4 text-justify">
                        Dr. Ashesh Jain is an experienced Internal Medicine
                        specialist providing comprehensive healthcare including
                        diabetes management, hypertension treatment, infection care,
                        thyroid disorders and preventive health checkups.
                    </p>

                    <p className="text-gray-600">
                        With years of clinical experience, he focuses on accurate
                        diagnosis, patient-centered care and modern treatment
                        approaches.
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

export default Doctors;