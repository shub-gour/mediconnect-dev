import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function BookAppointment() {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    // Fetch doctor info
    fetch(`http://localhost:5000/doctors/${doctorId}`)
      .then((res) => res.json())
      .then((data) => {
        setDoctor(data);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, [doctorId, navigate]);

  const handleBooking = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    if (!selectedDate || !selectedSlot) {
      alert("Please select date and time slot");
      return;
    }

    const bookingData = {
      doctor: doctor._id,
      user: user._id,
      appointmentDate: selectedDate,
      timeSlot: selectedSlot,
      ticketPrice: doctor.ticketPrice,
    };

    try {
      const res = await fetch("http://localhost:5000/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });
      const data = await res.json();
      if (res.ok) {
        alert("Booking successful!");
        navigate("/"); // Redirect to home or bookings page
      } else {
        alert("Booking failed: " + data.message);
      }
    } catch (err) {
      console.log(err);
      alert("Error creating booking");
    }
  };

  if (loading) return <div className="text-center mt-10">Loading doctor info...</div>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-5 py-10">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center text-primaryColor">
          Book Appointment
        </h2>

        <div className="text-center mb-6">
          <img
            src={doctor.photo || "/src/assets/images/doctor.png"}
            alt={doctor.name}
            className="w-32 h-32 object-cover rounded-full mx-auto mb-2"
          />
          <h3 className="text-xl font-semibold">{doctor.name}</h3>
          <p className="text-textColor">{doctor.specialization}</p>
          <p className="text-textColor mt-1">Fee: ₹{doctor.ticketPrice}</p>
        </div>

        <form onSubmit={handleBooking} className="space-y-5">
          <div>
            <label className="block mb-1 font-medium text-gray-700">Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primaryColor"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium text-gray-700">Select Time Slot</label>
            <select
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
              className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primaryColor"
              required
            >
              <option value="">--Select a slot--</option>
              {doctor.timeSlots.map((slot, idx) => (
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
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}
