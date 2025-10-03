import React from "react";

const services = [
  {
    title: "Online Consultation",
    description: "Consult top doctors from the comfort of your home.",
  },
  {
    title: "Appointment Booking",
    description: "Easily book appointments with our verified doctors.",
  },
  {
    title: "24/7 Support",
    description: "Our team is available round-the-clock to assist you.",
  },
  {
    title: "Health Records",
    description: "Keep all your medical reports organized online securely.",
  },
];

export default function Services() {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
      <div className="container mx-auto px-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold mb-3 text-primaryColor">
              {service.title}
            </h3>
            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
