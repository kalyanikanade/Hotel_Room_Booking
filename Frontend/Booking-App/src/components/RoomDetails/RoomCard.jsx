import React, { useContext } from "react";
import RoomImageSlider from "./RoomImageSlider";
import RoomInfo from "./Roominfo";
import "./RoomDetails.css";
import { UserContext } from "../UserContext";
import { useNavigate } from "react-router-dom";

const RoomCard = ({ room, selectedDateRange, onBookingSuccess }) => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const handleBooking = async (roomId, userId, selectedDateRange) => {
    if (!user) {
      return navigate("/auth");
    }

    const baseURL = "http://127.0.0.1:8000";

    const roomUrl = `${baseURL}/rooms/${roomId}/`;
    const userUrl = `${baseURL}/users/${userId}/`;

    if (selectedDateRange.startDate && !selectedDateRange.endDate) {
      selectedDateRange.endDate = selectedDateRange.startDate;
    }

    try {
      for (
        let currentDate = new Date(selectedDateRange.startDate);
        currentDate <= new Date(selectedDateRange.endDate);
        currentDate.setDate(currentDate.getDate() + 1)
      ) {
        const formattedDate = currentDate
          .toISOString()
          .split("T")[0];

        const response = await fetch(`${baseURL}/occupied-dates/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${user.token}`,
          },
          body: JSON.stringify({
            room: roomUrl,
            user: userUrl,
            date: formattedDate,
          }),
        });

        if (!response.ok) {
          throw new Error("Booking failed");
        }
      }

      alert("Room booked successfully ✅");

      if (onBookingSuccess) {
        onBookingSuccess();
      }

      // 🔥 Important — MyBookings page open karo
      navigate("/my-bookings");

    } catch (error) {
      console.error("Error during booking:", error);
      alert("Booking failed");
    }
  };

  return (
    <div className="room-card">
      <RoomImageSlider images={room.images} />
      <RoomInfo room={room} />

      {selectedDateRange ? (
        <button
          className="book-room-button"
          onClick={() =>
            handleBooking(room.id, user.user.id, selectedDateRange)
          }
          disabled={!selectedDateRange.startDate}
        >
          Book Room
        </button>
      ) : null}
    </div>
  );
};

export default RoomCard;