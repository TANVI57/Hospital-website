import { useState } from "react";
import { Link } from "react-router-dom";
import { Stethoscope } from "lucide-react";
import { MessageCircle, FileText } from "lucide-react";
function Navbar() {

    const [showPopup, setShowPopup] = useState(false);

    return (
        <nav className="bg-blue-700 text-white shadow-lg">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

               <div className="flex items-center gap-2">

          <Stethoscope size={28} className="text-white" />

          <h1 className="text-2xl font-bold">
            DivyaJivan Medical Hospital
          </h1>

        </div>
                <div className="space-x-6">

                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/doctors">Doctors</Link>
                    <Link to="/contact">Contact</Link>

                    {/* Book Appointment Button */}

                    <button
                        onClick={() => setShowPopup(true)}
                        className="bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold shadow hover:bg-gray-100"
                    >
                        Book Appointment
                    </button>

                </div>

            </div>

            {/* POPUP MODAL */}

            {showPopup && (

                <div className="fixed inset-0 z-50 flex items-center justify-end">

                    {/* Overlay */}

                    <div
                        className="absolute inset-0 bg-black/40"
                        onClick={() => setShowPopup(false)}
                    ></div>


                    {/* Slider Panel */}

                    <div className="relative w-64 h-auto bg-white shadow-xl p-6 mr-4 rounded-xl animate-[slideIn_.3s_ease]">

                        <h2 className="text-lg font-bold mb-6 text-gray-800 text-center">
                            Book Appointment
                        </h2>

                        {/* Form Option */}

                        <Link
                            to="/appointment"
                            onClick={() => setShowPopup(false)}
                            className="flex items-center gap-3 bg-blue-700 text-white py-3 px-4 rounded-lg mb-4 hover:bg-blue-800 transition"
                        >
                            <FileText size={18} />
                            Fill Form
                        </Link>


                        {/* WhatsApp Option */}

                        <a
                            href="https://wa.me/919428809625"
                            target="_blank"
                            className="flex items-center gap-3 bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition"
                        >
                            <MessageCircle size={18} />
                            WhatsApp
                        </a>


                        {/* Cancel */}

                        <button
                            onClick={() => setShowPopup(false)}
                            className="mt-6 text-gray-500 hover:text-gray-700 w-full text-center"
                        >
                            Cancel
                        </button>

                    </div>

                </div>

            )}
        </nav>
    );
}

export default Navbar;