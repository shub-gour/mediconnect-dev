import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetch(`http://localhost:5000/doctors/${id}`)
      .then((res) => res.json())
      .then((data) => setDoctor(data))
      .catch((err) => console.log(err));
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }
    if (!appointmentDate || !timeSlot) {
      alert("Please select date and time slot");
      return;
    }

    const bookingData = {
      doctor: doctor._id,
      user: user._id,
      appointmentDate,
      ticketPrice: doctor.ticketPrice,
    };

    try {
      const res = await fetch("http://localhost:5000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      const data = await res.json();
      alert("Appointment booked successfully!");
      navigate("/"); // Redirect to home or appointments page
    } catch (err) {
      console.log(err);
      alert("Error booking appointment");
    }
  };

  if (!doctor) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <div className="flex flex-col items-center md:flex-row md:items-start gap-6">
          <img
            src={doctor.photo || "/src/assets/images/doctor.png"}
            alt={doctor.name}
            className="w-32 h-32 object-cover rounded-full mb-4 md:mb-0"
          />
          <div>
            <h2 className="text-3xl font-bold text-headingColor mb-2">
              {doctor.name}
            </h2>
            <p className="text-gray-600 mb-1">
              <strong>Specialization:</strong> {doctor.specialization || "N/A"}
            </p>
            <p className="text-gray-600 mb-1">
              <strong>Bio:</strong> {doctor.bio || "N/A"}
            </p>
            <p className="text-gray-600 mb-1">
              <strong>Ticket Price:</strong> ₹{doctor.ticketPrice || "N/A"}
            </p>
            <p className="text-gray-600 mb-1">
              <strong>Qualifications:</strong>{" "}
              {doctor.qualifications?.join(", ") || "N/A"}
            </p>
            <p className="text-gray-600 mb-1">
              <strong>Experience:</strong>{" "}
              {doctor.experiences?.join(", ") || "N/A"}
            </p>
          </div>
        </div>

        {/* Booking Form */}
        <form
          onSubmit={handleBooking}
          className="mt-8 flex flex-col gap-4"
        >
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Appointment Date
            </label>
            <input
              type="date"
              value={appointmentDate}
              onChange={(e) => setAppointmentDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primaryColor"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium text-gray-700">
              Time Slot
            </label>
            <select
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primaryColor"
              required
            >
              <option value="">Select Slot</option>
              {doctor.timeSlots?.map((slot, idx) => (
                <option key={idx} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-primaryColor text-white py-3 rounded hover:bg-blue-700 transition"
          >
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
}
