import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function Appointment() {

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        date: "",
        time: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Appointment request submitted!");
    };

    return (
        <div className="bg-gray-50 min-h-screen">

            {/* Header */}

            <div className="bg-blue-700 text-white py-16 text-center">

                <h1 className="text-4xl font-bold">
                    Book Appointment
                </h1>

                <p className="mt-4 text-lg">
                    Schedule your consultation with our doctor
                </p>

            </div>


            {/* Form Section */}

            <div className="max-w-4xl mx-auto px-6 py-16">
                <div className="mb-6">
                    <Link
                        to="/"
                        className="flex items-center gap-2 text-blue-700 hover:text-blue-900 font-medium"
                    >
                        <ArrowLeft size={18} />
                        Back to Home
                    </Link>
                </div>
        <form
                    onSubmit={handleSubmit}
                    className="bg-white p-10 rounded-xl shadow-lg"
                >

                    <h2 className="text-2xl font-bold text-center mb-10">
                        Appointment Form
                    </h2>


                    {/* Two Column Grid */}

                    <div className="grid md:grid-cols-2 gap-6">

                        {/* Name */}

                        <div>

                            <label className="block mb-2 font-medium">
                                Patient Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                onChange={handleChange}
                                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Enter your name"
                            />

                        </div>


                        {/* Phone */}

                        <div>

                            <label className="block mb-2 font-medium">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                name="phone"
                                onChange={handleChange}
                                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Enter phone number"
                            />

                        </div>


                        {/* Date */}

                        <div>

                            <label className="block mb-2 font-medium">
                                Appointment Date
                            </label>

                            <input
                                type="date"
                                name="date"
                                onChange={handleChange}
                                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />

                        </div>


                        {/* Time */}

                        <div>

                            <label className="block mb-2 font-medium">
                                Preferred Time
                            </label>

                            <input
                                type="time"
                                name="time"
                                onChange={handleChange}
                                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />

                        </div>

                    </div>


                    {/* Message */}

                    <div className="mt-6">

                        <label className="block mb-2 font-medium">
                            Message
                        </label>

                        <textarea
                            name="message"
                            rows="4"
                            onChange={handleChange}
                            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Describe your problem"
                        ></textarea>

                    </div>


                    {/* Center Button */}

                    <div className="flex justify-center mt-8">

                        <button
                            type="submit"
                            className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                        >
                            Book Appointment
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default Appointment;