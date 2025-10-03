import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleBookClick = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate("/login");
    } else {
      navigate("/book-appointment");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-primaryColor text-white py-20">
        <div className="container mx-auto text-center px-5">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to MediConnect
          </h1>
          <p className="text-lg md:text-xl mb-8">
            Your trusted platform for finding doctors and booking appointments
            instantly.
          </p>
          <button
            onClick={handleBookClick}
            className="bg-yellowColor text-primaryColor font-bold px-6 py-3 rounded hover:bg-yellow-500 transition"
          >
            Book Appointment
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">Find Doctors</h3>
              <p>Search for experienced doctors by specialization and location.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">Book Appointments</h3>
              <p>
                Easily book appointments online with available time slots.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">Patient Reviews</h3>
              <p>
                Read reviews and ratings from other patients to make informed
                choices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-5">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose MediConnect
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">Trusted Doctors</h3>
              <p>
                Verified and experienced medical professionals for all your
                needs.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
              <p>
                Book appointments in just a few clicks, anytime and anywhere.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p>Get assistance whenever you need help with your appointments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Ready to take care of your health?
        </h2>
        <button
          onClick={handleBookClick}
          className="bg-primaryColor text-white font-bold px-8 py-3 rounded hover:bg-blue-700 transition"
        >
          Book Appointment
        </button>
      </section>
    </div>
  );
}
