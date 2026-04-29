import { useState } from "react";
import "./Calendar.css";

function Calendar({ onCheckAvailability }) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Monday → Sunday order
  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [errorMessage, setErrorMessage] = useState("");

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // first day of month aligned to Monday start
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7;

  const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleCheckAvailability = () => {
    setErrorMessage("");

    if (!startDate || !endDate) {
      setErrorMessage("Dates not selected");
      return;
    }

    const formatToLocalDate = (date, time = "00:00:00") => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day} ${time}`;
    };

    const startStr = formatToLocalDate(startDate, "12:00:00");
    const endStr = formatToLocalDate(endDate, "11:59:00");

    onCheckAvailability(startStr, endStr);
  };

  const changeMonth = (direction) => {
    let newMonth = currentMonth + direction;
    let newYear = currentYear;

    if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    }

    if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    }

    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  return (
    <div className="calendar">

      <h3>Choose a date for your parking reservation:</h3>

      {/* HEADER */}
      <div className="calendar-header">
        <button onClick={() => changeMonth(-1)}>&#10094;</button>
        <h5>{months[currentMonth]} {currentYear}</h5>
        <button onClick={() => changeMonth(1)}>&#10095;</button>
      </div>

      {/* WEEK DAYS */}
      <div className="calendar-weekdays">
        {weekdays.map((day) => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}
      </div>

      {/* DAYS GRID */}
      <div className="calendar-days">

        {/* EMPTY CELLS FOR ALIGNMENT */}
        {Array.from({ length: startOffset }).map((_, i) => (
          <div key={"empty-" + i} className="calendar-day empty"></div>
        ))}

        {/* REAL DAYS */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const dateObj = new Date(currentYear, currentMonth, day);

          const isPast =
            dateObj < new Date(today.getFullYear(), today.getMonth(), today.getDate());

          const isToday =
            day === today.getDate() &&
            currentMonth === today.getMonth() &&
            currentYear === today.getFullYear();

          const isSelectedStart =
            startDate &&
            dateObj.toDateString() === startDate.toDateString();

          const isSelectedEnd =
            endDate &&
            dateObj.toDateString() === endDate.toDateString();

          const isInRange =
            startDate &&
            endDate &&
            dateObj > startDate &&
            dateObj < endDate;

          return (
            <div
              key={day}
              onClick={() => {
                if (isPast) return;

                const selected = new Date(currentYear, currentMonth, day);

                setErrorMessage("");

                if (!startDate || (startDate && endDate)) {
                  setStartDate(selected);
                  setEndDate(null);
                  return;
                }

                if (selected > startDate) {
                  setEndDate(selected);
                }
              }}
              className={`calendar-day
                ${isToday ? "today" : ""}
                ${isSelectedStart ? "selected-start" : ""}
                ${isSelectedEnd ? "selected-end" : ""}
                ${isInRange ? "in-range" : ""}
              `}
            >
              <span>{day}</span>
            </div>
          );
        })}
      </div>

      {/* SELECTED DATES */}
      <div style={{
        marginTop: "20px",
        display: "flex",
        justifyContent: "center",
        gap: "40px"
      }}>
        <div>
          <strong>Starting date: </strong>
          {startDate ? formatDate(startDate) : "Not selected"}
        </div>

        <div>
          <strong>Ending date: </strong>
          {endDate ? formatDate(endDate) : "Not selected"}
        </div>
      </div>

      {/* BUTTON + ERROR */}
      <div style={{ marginTop: "20px", textAlign: "center" }}>
        <button
          type="button"
          onClick={handleCheckAvailability}
          className="check-btn"
        >
          Check Availability
        </button>

        {errorMessage && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {errorMessage}
          </p>
        )}
      </div>
    </div>
  );
}

export default Calendar;
