import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Doctors() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    // Fetch doctors from backend
    fetch("http://localhost:5000/doctors")
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.log(err));
  }, []);

  const handleBookClick = (doctorId) => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate("/login");
    } else {
      navigate(`/doctors/${doctorId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <h1 className="text-4xl font-bold text-center mb-10 text-headingColor">
        Our Doctors
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {doctors.map((doctor) => (
          <div
            key={doctor._id}
            className="bg-white rounded-lg shadow-panelShadow p-6 flex flex-col items-center"
          >
            <img
              src={doctor.photo || "/src/assets/images/doctor.png"}
              alt={doctor.name}
              className="w-32 h-32 object-cover rounded-full mb-4"
            />
            <h2 className="text-xl font-semibold mb-2">{doctor.name}</h2>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Specialization:</strong> {doctor.specialization || "N/A"}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Bio:</strong> {doctor.bio || "N/A"}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Ticket Price:</strong> ₹{doctor.ticketPrice || "N/A"}
            </p>
            {doctor.timeSlots && doctor.timeSlots.length > 0 && (
              <div className="mb-4">
                <strong>Available Slots:</strong>
                <ul className="text-sm text-gray-500">
                  {doctor.timeSlots.map((slot, idx) => (
                    <li key={idx}>{slot}</li>
                  ))}
                </ul>
              </div>
            )}
            <button
              onClick={() => handleBookClick(doctor._id)}
              className="bg-primaryColor text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
