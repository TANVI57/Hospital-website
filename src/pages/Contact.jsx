import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
function Contact() {
    return (
        <div className="bg-gray-50 min-h-screen">

            {/* Header */}

            <div className="bg-blue-700 text-white py-16 text-center">


                <h1 className="text-4xl font-bold">
                    Contact Us
                </h1>

                <p className="mt-4 text-lg">
                    We are here to help you
                </p>

            </div>



            {/* Contact Section */}

            <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">

                {/* Contact Details */}

                <div>

                    <h2 className="text-2xl font-bold mb-6">
                        Hospital Information
                    </h2>

                    <p className="mb-4 text-gray-600">
                        📍 DivyaJivan Medical Hospital
                        Odhav, Ahmedabad, Gujarat
                    </p>

                    <p className="mb-4 text-gray-600">
                        📞 Phone: +91 9104411920
                    </p>

                    <p className="mb-4 text-gray-600">
                        ✉ Email: divyajivanhospital@gmail.com
                    </p>

                    <p className="text-gray-600 leading-relaxed">
                        ⏰ <span className="font-semibold">Consulting Hours:</span> <br />

                        <span className="font-medium">Monday – Friday</span> <br />
                        Morning: 10:00 AM – 1:00 PM <br />
                        Evening: 6:00 PM – 8:30 PM <br /><br />

                        <span className="font-medium">Saturday</span> <br />
                        Morning: 10:00 AM – 1:00 PM <br />
                        Evening: Closed
                    </p>
                </div>



                {/* Contact Form */}

                <form className="bg-white p-8 rounded-xl shadow">
                   
                        <div className="mb-6">
                            <Link
                                to="/"
                                className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-medium"
                            >
                                <ArrowLeft size={18} />
                                Back to Home
                            </Link>
                        </div>
                        

                        <h2 className="text-2xl font-bold mb-6 text-center">
                            Send Message
                        </h2>

                        <input
                            type="text"
                            placeholder="Your Name"
                            className="w-full border p-3 rounded mb-4"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="w-full border p-3 rounded mb-4"
                        />

                        <input
                            type="tel"
                            placeholder="Phone Number"
                            className="w-full border p-3 rounded mb-4"
                        />

                        <textarea
                            placeholder="Your Message"
                            rows="4"
                            className="w-full border p-3 rounded mb-4"
                        ></textarea>

                        <div className="flex justify-center mt-3">

                        <button
                            type="submit"
                            className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                        >
                            Send Message
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default Contact;