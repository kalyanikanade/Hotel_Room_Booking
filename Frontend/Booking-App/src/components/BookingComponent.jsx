import React, { useEffect, useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import RoomCard from "./RoomDetails/RoomCard";
import "./BookingComponent.css";

const BookingComponent = ({ currentUser }) => {
  const [selectedDates, setSelectedDates] = useState({
    startDate: null,
    endDate: null,
  });

  const [currentDate, setCurrentDate] = useState(new Date());
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [isFiltered, setIsFiltered] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [roomData, setRoomData] = useState([]);

  // ✅ FIXED FETCH FUNCTION
  useEffect(() => {
    async function fetchRoomData() {
      try {
        const response = await fetch(
          "http://127.0.0.1:8000/rooms/"   // ✅ Correct endpoint
        );

        if (!response.ok) {
          throw new Error("Failed to fetch room data.");
        }

        const data = await response.json();
        console.log("Rooms fetched:", data);
        setRoomData(data);

      } catch (error) {
        console.error("Error during fetch:", error);
        setError("Could not load rooms.");
      }
    }

    fetchRoomData();
  }, []);

  const handleDateClick = (day, monthOffset = 0) => {
    const selectedDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + monthOffset,
      day
    );

    if (!selectedDates.startDate || selectedDates.endDate) {
      setSelectedDates({ startDate: selectedDate, endDate: null });
    } else if (selectedDate > selectedDates.startDate) {
      setSelectedDates({ ...selectedDates, endDate: selectedDate });
    } else {
      setSelectedDates({
        startDate: selectedDate,
        endDate: selectedDates.startDate,
      });
    }

    setError("");
  };

  const handleMonthChange = (increment) => {
    const newDate = new Date(
      currentDate.setMonth(currentDate.getMonth() + increment)
    );
    setCurrentDate(new Date(newDate));
  };

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const handleFilterRooms = () => {
    if (!selectedDates.startDate) {
      setError("Please select a date.");
      return;
    }

    const start = selectedDates.startDate;
    const end = selectedDates.endDate || start;

    const isDateInRange = (occupiedDate) => {
      const occupied = new Date(occupiedDate);
      return occupied >= start && occupied <= end;
    };

    const availableRooms = roomData.filter((room) =>
      room.occupiedDates.every((occ) => !isDateInRange(occ.date))
    );

    setFilteredRooms(availableRooms);
    setIsFiltered(true);
  };

  const days = generateCalendarDays();

  return (
    <div className="booking-container">
      <div className="calendar-header">
        <button onClick={() => handleMonthChange(-1)}>
          <FaArrowLeft />
        </button>

        <h2>
          {currentDate.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
        </h2>

        <button onClick={() => handleMonthChange(1)}>
          <FaArrowRight />
        </button>
      </div>

      <div className="calendar-days">
        {days.map((day, index) => (
          <div
            key={index}
            className="calendar-day"
            onClick={() => handleDateClick(day)}
          >
            {day}
          </div>
        ))}
      </div>

      <button className="book-rooms-button" onClick={handleFilterRooms}>
        Book Rooms
      </button>

      {error && <p className="error-message">{error}</p>}
      {success && <p>{success}</p>}

      <div className="filtered-rooms">
        {filteredRooms.length > 0 ? (
          filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              selectedDateRange={selectedDates}
            />
          ))
        ) : (
          isFiltered && <p>No available rooms.</p>
        )}
      </div>
    </div>
  );
};

export default BookingComponent;