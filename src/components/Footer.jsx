import { Phone, MapPin, Instagram, Youtube, Facebook } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"

function Footer() {

    return (

        <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 mt-16">

            <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">


                {/* LOCATION */}

                <div>

                    <h3 className="text-white text-lg font-semibold mb-4 flex items-center gap-2">
                        <MapPin className="text-blue-500" />
                        Hospital Location
                    </h3>

                    <div className="rounded-xl overflow-hidden shadow-md border border-gray-800">

                        <iframe
                            title="hospital-location"
                            src="https://www.google.com/maps?q=Divyajivan+Hospital+Odhav+Ahmedabad&output=embed"
                            className="w-full h-44 border-0"
                        />

                    </div>

                    <a
                        href="https://www.google.com/maps/dir//Divyajivan+Hospital,+Raj+Complex,+Near+Gauri+cinema,+Ramrajya+Nagar,+Odhav,+Ahmedabad,+Gujarat+382415/@22.9951199,72.4849859,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x395e8667ff5ff4fb:0x35a882d0eb262051!2m2!1d72.6388401!2d23.0127701"
                        target="_blank"
                        className="text-blue-400 text-sm mt-3 inline-block hover:text-blue-300 transition"
                    >
                        Open in Google Maps →
                    </a>

                </div>



                {/* CONTACT */}

                <div>

                    <h3 className="text-white text-lg font-semibold mb-5">
                        Contact
                    </h3>

                    <div className="space-y-4 text-sm">

                        <div className="flex items-center gap-3">

                            <div className="bg-blue-600/20 p-2 rounded-lg">
                                <Phone className="text-blue-400" size={18} />
                            </div>

                            <a href="tel:+919428809625" className="hover:text-white transition">
                                +91 9104411920                            </a>

                        </div>

                        <p className="text-gray-400 leading-relaxed text-sm pt-1">
                            For appointments and medical consultation please call or
                            connect with us through social media.
                        </p>

                    </div>

                </div>



                {/* SOCIAL MEDIA */}

                <div>

                    <h3 className="text-white text-lg font-semibold mb-5">
                        Follow Us
                    </h3>

                    <div className="flex gap-4">

                        <a
                            href="https://wa.me/919428809625"
                            target="_blank"
                            className="bg-green-500/90 hover:bg-green-500 p-3 rounded-full transition transform hover:scale-110 shadow"
                        >
                            <FaWhatsapp size={20} className="text-white" />
                        </a>

                        <a
                            href="https://instagram.com/medicine_meets_music"
                            target="_blank"
                            className="bg-pink-600 hover:bg-pink-500 p-3 rounded-full transition transform hover:scale-110 shadow"
                        >
                            <Instagram size={20} className="text-white" />
                        </a>

                        <a
                            href="#"
                            target="_blank"
                            className="bg-blue-600 hover:bg-blue-500 p-3 rounded-full transition transform hover:scale-110 shadow"
                        >
                            <Facebook size={20} className="text-white" />
                        </a>

                        <a
                            href="https://youtube.com/@jainashesh"
                            target="_blank"
                            className="bg-red-600 hover:bg-red-500 p-3 rounded-full transition transform hover:scale-110 shadow"
                        >
                            <Youtube size={20} className="text-white" />
                        </a>

                    </div>

                    <p className="text-gray-400 text-sm mt-4">
                        Stay connected for health updates and awareness.
                    </p>

                </div>


            </div>



            {/* BOTTOM */}

            <div className="border-t border-gray-800">

                <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-2">

                    <p className="tracking-wide">
                        © {new Date().getFullYear()}
                        <span className="text-white font-medium ml-1">
                            Divyajivan Hospital
                        </span>. All Rights Reserved.
                    </p>

                    <p className="tracking-wide">
                        Developed by
                        <span className="text-blue-400 font-semibold ml-1">
                            PM Digital Solutions
                        </span>
                    </p>

                </div>

            </div>

        </footer>

    )

}

export default Footer