"use strict";

function validateBooking({ name, email, seats }) {
  const errors = [];
  if (!/^[A-Za-z]+$/.test(name.trim())) errors.push("Name must contain letters only.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.push("Enter a valid email address.");
  const seatCount = Number(seats);
  if (!Number.isInteger(seatCount) || seatCount < 1 || seatCount > 10) {
    errors.push("Choose between 1 and 10 seats.");
  }
  return errors;
}

if (typeof document === "undefined") {
  const exampleBooking = { name: "Aarav", email: "aarav@example.com", seats: 2 };
  console.log("Example booking validation:", validateBooking(exampleBooking));
} else {
  const bookingForm = document.querySelector("#movie-booking-form");
  const result = document.querySelector("#booking-result");

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const booking = Object.fromEntries(new FormData(bookingForm).entries());
    const errors = validateBooking(booking);
    ["name", "email", "seats"].forEach((field) => {
      document.querySelector(`#booking-${field}-error`).textContent =
        errors.find((message) => message.toLowerCase().includes(field === "seats" ? "seat" : field)) || "";
    });

    if (errors.length > 0) {
      result.textContent = errors.join("\n");
      return;
    }

    booking.seats = Number(booking.seats);
    result.textContent = `Booking confirmed:\n${JSON.stringify(booking, null, 2)}`;
  });
}
