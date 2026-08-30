// script.js

const events = [
  {
    id: 1,
    title: "Digital Innovation Summit",
    category: "Technology",
    date: "12 September 2026",
    time: "10:00 - 16:00",
    location: "Sandton Convention Centre",
    places: 50,
    capacity: 150,
    price: 0,
    vendors: 3,
    description:
      "A full-day event exploring digital innovation, emerging technologies and practical transformation.",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80"
  },

  {
    id: 2,
    title: "Johannesburg Business Expo",
    category: "Business",
    date: "24 September 2026",
    time: "09:00 - 17:00",
    location: "Gallagher Convention Centre",
    places: 120,
    capacity: 500,
    price: 250,
    vendors: 10,
    description:
      "Connect with businesses, entrepreneurs and industry leaders at this major business networking event.",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80"
  },

  {
    id: 3,
    title: "Creative Arts Festival",
    category: "Arts",
    date: "03 October 2026",
    time: "11:00 - 18:00",
    location: "Maboneng Precinct",
    places: 80,
    capacity: 200,
    price: 100,
    vendors: 4,
    description:
      "Celebrate local art, music, design and creative entrepreneurship.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80"
  },

  {
    id: 4,
    title: "Entrepreneurship Conference",
    category: "Business",
    date: "18 October 2026",
    time: "08:30 - 16:30",
    location: "Johannesburg",
    places: 90,
    capacity: 250,
    price: 150,
    vendors: 5,
    description:
      "Learn from entrepreneurs and industry experts while building valuable business connections.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80"
  }
];


let bookings = [
  {
    id: "EMS-00125",
    eventId: 1,
    status: "Confirmed",
    ticketType: "Standard"
  }
];

let selectedEventId = null;
let selectedBookingId = null;


/* ==============================
   PAGE ROUTING
================================ */

function showPage(page, eventId = null) {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  switch (page) {

    case "events":
      renderEvents();
      break;

    case "eventDetails":
      renderEventDetails(eventId);
      break;

    case "register":
      renderRegister();
      break;

    case "login":
      renderLogin();
      break;

    case "bookings":
      renderBookings();
      break;

    case "bookingConfirmation":
      renderBookingConfirmation(eventId);
      break;

    case "organizerDashboard":
      renderOrganizerDashboard();
      break;

    case "createEvent":
      renderCreateEvent();
      break;

    case "manageEvents":
      renderManageEvents();
      break;

    case "organizerBookings":
      renderOrganizerBookings();
      break;

    case "adminDashboard":
      renderAdminDashboard();
      break;

    case "eventApproval":
      renderEventApproval();
      break;

    case "users":
      renderUsers();
      break;

    case "vendors":
      renderVendorOpportunities();
      break;

    case "vendorApplication":
      renderVendorApplication(eventId);
      break;

    case "vendorStatus":
      renderVendorStatus();
      break;

    case "vendorReview":
      renderVendorReview();
      break;

    case "managementDashboard":
      renderManagementDashboard();
      break;

    default:
      renderEvents();
  }
}


/* ==============================
   EVENT BROWSING
================================ */

function renderEvents(filteredEvents = events) {

  document.getElementById("app").innerHTML = `

    <section class="hero">
      <div class="container">

        <div class="row align-items-center">

          <div class="col-lg-8">

            <span class="badge bg-light text-primary mb-3">
              EVENT MANAGEMENT SYSTEM
            </span>

            <h1>
              Discover your next event
            </h1>

            <p class="lead">
              Search, discover and book events from one simple platform.
            </p>

            <button
              class="btn btn-light btn-lg"
              onclick="document.getElementById('eventsSection').scrollIntoView()"
            >
              Find an Event
            </button>

          </div>

        </div>

      </div>
    </section>


    <section
      id="eventsSection"
      class="container py-5"
    >

      <div class="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h2 class="section-title mb-1">
            Find an Event
          </h2>

          <p class="text-muted">
            Browse available events.
          </p>
        </div>

      </div>


      <!-- SEARCH -->

      <div class="info-box mb-5">

        <div class="row g-3">

          <div class="col-lg-6">

            <label class="form-label">
              Search events
            </label>

            <input
              type="text"
              id="searchInput"
              class="form-control"
              placeholder="Search events..."
            >

          </div>


          <div class="col-md-4 col-lg-2">

            <label class="form-label">
              Category
            </label>

            <select
              id="categoryFilter"
              class="form-select"
            >

              <option value="">
                All Categories
              </option>

              <option value="Technology">
                Technology
              </option>

              <option value="Business">
                Business
              </option>

              <option value="Arts">
                Arts
              </option>

            </select>

          </div>


          <div class="col-md-4 col-lg-2">

            <label class="form-label">
              Location
            </label>

            <select
              id="locationFilter"
              class="form-select"
            >

              <option value="">
                All Locations
              </option>

              <option value="Sandton">
                Sandton
              </option>

              <option value="Gallagher">
                Gallagher
              </option>

              <option value="Maboneng">
                Maboneng
              </option>

              <option value="Johannesburg">
                Johannesburg
              </option>

            </select>

          </div>


          <div class="col-md-4 col-lg-2 d-flex align-items-end">

            <button
              class="btn btn-primary w-100"
              onclick="searchEvents()"
            >
              <i class="bi bi-search"></i>
              Search
            </button>

          </div>

        </div>

      </div>


      <!-- EVENTS -->

      <div class="row g-4">

        ${
          filteredEvents.length
            ? filteredEvents.map(eventCard).join("")
            : `
              <div class="col-12">
                <div class="alert alert-info">
                  No events found.
                </div>
              </div>
            `
        }

      </div>

    </section>
  `;
}


function eventCard(event) {

  return `

    <div class="col-md-6 col-xl-4">

      <div class="card event-card">

        <img
          src="${event.image}"
          class="event-image"
          alt="${event.title}"
        >

        <div class="card-body d-flex flex-column">

          <span class="event-category">
            ${event.category}
          </span>

          <h5 class="fw-bold">
            ${event.title}
          </h5>

          <p class="text-muted small mb-2">

            <i class="bi bi-calendar3"></i>
            ${event.date}

          </p>

          <p class="text-muted small mb-2">

            <i class="bi bi-clock"></i>
            ${event.time}

          </p>

          <p class="text-muted small">

            <i class="bi bi-geo-alt"></i>
            ${event.location}

          </p>

          <p class="small">
            <strong>${event.places}</strong>
            available places
          </p>

          <div class="mt-auto">

            <button
              class="btn btn-outline-primary w-100"
              onclick="showPage('eventDetails', ${event.id})"
            >
              View Details
            </button>

          </div>

        </div>

      </div>

    </div>
  `;
}


function searchEvents() {

  const search =
    document.getElementById("searchInput").value.toLowerCase();

  const category =
    document.getElementById("categoryFilter").value;

  const location =
    document.getElementById("locationFilter").value.toLowerCase();


  const filtered = events.filter(event => {

    const matchesSearch =
      event.title.toLowerCase().includes(search) ||
      event.description.toLowerCase().includes(search);

    const matchesCategory =
      !category ||
      event.category === category;

    const matchesLocation =
      !location ||
      event.location.toLowerCase().includes(location);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLocation
    );
  });


  renderEvents(filtered);
}


/* ==============================
   EVENT DETAILS
================================ */

function renderEventDetails(id) {

  const event =
    events.find(item => item.id === id);

  if (!event) {
    renderEvents();
    return;
  }


  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <div class="mb-4">

        <button
          class="btn btn-outline-secondary"
          onclick="showPage('events')"
        >
          <i class="bi bi-arrow-left"></i>
          Back to Events
        </button>

      </div>


      <div class="row g-5">

        <div class="col-lg-7">

          <img
            src="${event.image}"
            class="event-detail-image"
            alt="${event.title}"
          >

        </div>


        <div class="col-lg-5">

          <span class="event-category">
            ${event.category}
          </span>

          <h1 class="fw-bold mt-2">
            ${event.title}
          </h1>

          <div class="info-box mt-4">

            <p>
              <i class="bi bi-calendar3 text-primary me-2"></i>
              <strong>Date:</strong>
              ${event.date}
            </p>

            <p>
              <i class="bi bi-clock text-primary me-2"></i>
              <strong>Time:</strong>
              ${event.time}
            </p>

            <p>
              <i class="bi bi-geo-alt text-primary me-2"></i>
              <strong>Location:</strong>
              ${event.location}
            </p>

            <p>
              <i class="bi bi-people text-primary me-2"></i>
              <strong>Available places:</strong>
              ${event.places}
            </p>

            <p>
              <i class="bi bi-ticket text-primary me-2"></i>
              <strong>Ticket:</strong>
              ${
                event.price === 0
                  ? "Free"
                  : "R " + event.price
              }
            </p>

          </div>

        </div>

      </div>


      <div class="row mt-5">

        <div class="col-lg-8">

          <div class="info-box">

            <h3 class="fw-bold mb-3">
              About this event
            </h3>

            <p>
              ${event.description}
            </p>

            <hr>

            <h5>
              Booking Status
            </h5>

            <span class="badge bg-success">
              Open
            </span>

          </div>

        </div>


        <div class="col-lg-4">

          <div class="info-box">

            <h4>
              Book your place
            </h4>

            <p class="text-muted">
              Secure your place at this event.
            </p>

            <h3 class="mb-3">
              ${
                event.price === 0
                  ? "FREE"
                  : "R " + event.price
              }
            </h3>

            <button
              class="btn btn-primary btn-lg w-100"
              onclick="openBooking(${event.id})"
            >
              <i class="bi bi-ticket-perforated"></i>
              Book a Place
            </button>

          </div>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   BOOKING
================================ */

function openBooking(id) {

  selectedEventId = id;

  const event =
    events.find(item => item.id === id);

  document.getElementById("bookingModalBody").innerHTML = `

    <div class="mb-3">

      <h5>
        ${event.title}
      </h5>

      <p class="text-muted">
        ${event.date}<br>
        ${event.time}<br>
        ${event.location}
      </p>

    </div>


    <div class="mb-3">

      <label class="form-label">
        Attendee
      </label>

      <input
        class="form-control"
        value="Logged-in User"
        readonly
      >

    </div>


    <div class="mb-3">

      <label class="form-label">
        Email
      </label>

      <input
        class="form-control"
        value="user@email.com"
        readonly
      >

    </div>


    <div class="mb-3">

      <label class="form-label">
        Ticket Type
      </label>

      <select class="form-select">

        <option>
          Standard
        </option>

        <option>
          VIP
        </option>

      </select>

    </div>


    <div class="alert alert-info">

      ${
        event.price === 0
          ? "Payment is not required. This is a free event."
          : "Payment required: R " + event.price
      }

    </div>
  `;


  const modal =
    new bootstrap.Modal(
      document.getElementById("bookingModal")
    );

  modal.show();
}


function confirmBooking() {

  const event =
    events.find(item => item.id === selectedEventId);

  const reference =
    "EMS-" +
    String(
      10000 + Math.floor(Math.random() * 89999)
    );


  bookings.push({

    id: reference,

    eventId: event.id,

    status: "Confirmed",

    ticketType: "Standard"

  });


  bootstrap.Modal
    .getInstance(
      document.getElementById("bookingModal")
    )
    .hide();


  setTimeout(() => {

    showPage(
      "bookingConfirmation",
      event.id
    );

  }, 300);

}


function renderBookingConfirmation(eventId) {

  const event =
    events.find(item => item.id === eventId);

  const booking =
    bookings[bookings.length - 1];


  document.getElementById("app").innerHTML = `

    <div class="container">

      <div class="booking-success">

        <div class="card border-0 shadow-sm text-center p-5">

          <div class="success-icon">

            <i class="bi bi-check-circle-fill"></i>

          </div>

          <h1 class="fw-bold mt-3">
            Your Booking is Confirmed
          </h1>

          <p class="lead">
            ${event.title}
          </p>


          <div class="info-box text-start my-4">

            <p>
              <strong>Date / Time:</strong><br>
              ${event.date}, ${event.time}
            </p>

            <p>
              <strong>Location:</strong><br>
              ${event.location}
            </p>

            <p class="mb-0">
              <strong>Booking Reference:</strong><br>
              ${booking.id}
            </p>

          </div>


          <div>

            <button
              class="btn btn-primary me-2"
              onclick="showPage('bookings')"
            >
              View My Bookings
            </button>

            <button
              class="btn btn-outline-secondary"
              onclick="showPage('events')"
            >
              Browse Events
            </button>

          </div>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   MY BOOKINGS
================================ */

function renderBookings() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <h1 class="section-title">
        My Bookings
      </h1>

      <p class="text-muted mb-4">
        View your current and past bookings.
      </p>


      <div class="card table-card">

        <div class="table-responsive">

          <table class="table table-hover mb-0">

            <thead class="table-light">

              <tr>

                <th>Event</th>
                <th>Date</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>

              </tr>

            </thead>


            <tbody>

              ${
                bookings.length
                  ? bookings.map(bookingRow).join("")
                  : `
                    <tr>
                      <td colspan="5" class="text-center py-5">
                        No bookings found.
                      </td>
                    </tr>
                  `
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  `;
}


function bookingRow(booking) {

  const event =
    events.find(item => item.id === booking.eventId);


  return `

    <tr>

      <td>
        <strong>
          ${event.title}
        </strong>

        <br>

        <small class="text-muted">
          ${booking.id}
        </small>

      </td>

      <td>
        ${event.date}
      </td>

      <td>
        ${event.location}
      </td>

      <td>

        <span
          class="badge ${
            booking.status === "Confirmed"
              ? "bg-success"
              : "bg-secondary"
          }"
        >
          ${booking.status}
        </span>

      </td>

      <td>

        <button
          class="btn btn-sm btn-outline-primary"
          onclick="showPage('eventDetails', ${event.id})"
        >
          View Details
        </button>

        ${
          booking.status === "Confirmed"
            ? `
              <button
                class="btn btn-sm btn-outline-danger"
                onclick="openCancel('${booking.id}')"
              >
                Cancel
              </button>
            `
            : ""
        }

      </td>

    </tr>
  `;
}


function openCancel(id) {

  selectedBookingId = id;

  const modal =
    new bootstrap.Modal(
      document.getElementById("cancelModal")
    );

  modal.show();
}


function cancelBooking() {

  const booking =
    bookings.find(
      item => item.id === selectedBookingId
    );

  if (booking) {
    booking.status = "Cancelled";
  }


  bootstrap.Modal
    .getInstance(
      document.getElementById("cancelModal")
    )
    .hide();


  setTimeout(() => {
    renderBookings();
  }, 300);
}


/* ==============================
   REGISTER
================================ */

function renderRegister() {

  document.getElementById("app").innerHTML = `

    <div class="container">

      <div class="card auth-card">

        <div class="card-body p-5">

          <h2 class="fw-bold">
            Create Account
          </h2>

          <p class="text-muted mb-4">
            Create a new Event Management System account.
          </p>


          <form onsubmit="createAccount(event)">

            <div class="row">

              <div class="col-md-6 mb-3">

                <label class="form-label">
                  First Name
                </label>

                <input
                  type="text"
                  class="form-control"
                  required
                >

              </div>


              <div class="col-md-6 mb-3">

                <label class="form-label">
                  Last Name
                </label>

                <input
                  type="text"
                  class="form-control"
                  required
                >

              </div>

            </div>


            <div class="mb-3">

              <label class="form-label">
                Email
              </label>

              <input
                type="email"
                class="form-control"
                required
              >

            </div>


            <div class="mb-3">

              <label class="form-label">
                Password
              </label>

              <input
                type="password"
                class="form-control"
                required
              >

            </div>


            <div class="mb-4">

              <label class="form-label">
                Confirm Password
              </label>

              <input
                type="password"
                class="form-control"
                required
              >

            </div>


            <button
              class="btn btn-primary w-100"
            >
              CREATE ACCOUNT
            </button>

          </form>


          <div class="text-center mt-4">

            Already have an account?

            <a
              href="#"
              onclick="showPage('login')"
            >
              Log In
            </a>

          </div>

        </div>

      </div>

    </div>
  `;
}


function createAccount(event) {

  event.preventDefault();

  alert(
    "Account created successfully. Prototype only."
  );

  showPage("login");
}


/* ==============================
   LOGIN
================================ */

function renderLogin() {

  document.getElementById("app").innerHTML = `

    <div class="container">

      <div class="card auth-card">

        <div class="card-body p-5">

          <h2 class="fw-bold">
            Log In
          </h2>

          <p class="text-muted mb-4">
            Access your account.
          </p>


          <form onsubmit="login(event)">

            <div class="mb-3">

              <label class="form-label">
                Email
              </label>

              <input
                type="email"
                class="form-control"
                required
              >

            </div>


            <div class="mb-3">

              <label class="form-label">
                Password
              </label>

              <input
                type="password"
                class="form-control"
                required
              >

            </div>


            <div class="form-check mb-4">

              <input
                type="checkbox"
                class="form-check-input"
                id="remember"
              >

              <label
                class="form-check-label"
                for="remember"
              >
                Remember me
              </label>

            </div>


            <button
              class="btn btn-primary w-100"
            >
              LOG IN
            </button>

          </form>


          <div class="text-center mt-4">

            <a href="#">
              Forgot password?
            </a>

            <br>

            Don't have an account?

            <a
              href="#"
              onclick="showPage('register')"
            >
              Create Account
            </a>

          </div>

        </div>

      </div>

    </div>
  `;
}


function login(event) {

  event.preventDefault();

  alert(
    "Login successful. Prototype only."
  );

  showPage("events");
}


/* ==============================
   ORGANIZER DASHBOARD
================================ */

function renderOrganizerDashboard() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <div class="dashboard-header">

        <div class="d-flex justify-content-between">

          <div>

            <h1 class="fw-bold">
              Organizer Dashboard
            </h1>

            <p class="text-muted mb-0">
              Manage your events and bookings.
            </p>

          </div>

          <button
            class="btn btn-outline-danger"
            onclick="showPage('events')"
          >
            Logout
          </button>

        </div>

      </div>


      <div class="row g-4 mb-4">

        ${statCard(
          "Total Events",
          "12",
          "bi-calendar-event"
        )}

        ${statCard(
          "Pending Approval",
          "3",
          "bi-hourglass-split"
        )}

        ${statCard(
          "Published",
          "8",
          "bi-check-circle"
        )}

        ${statCard(
          "Total Bookings",
          "486",
          "bi-people"
        )}

      </div>


      <div class="row g-3 mb-5">

        <div class="col-md-4">

          <button
            class="btn btn-primary w-100 py-3"
            onclick="showPage('createEvent')"
          >
            <i class="bi bi-plus-circle"></i>
            Create Event
          </button>

        </div>

        <div class="col-md-4">

          <button
            class="btn btn-outline-primary w-100 py-3"
            onclick="showPage('manageEvents')"
          >
            Manage Events
          </button>

        </div>

        <div class="col-md-4">

          <button
            class="btn btn-outline-primary w-100 py-3"
            onclick="showPage('organizerBookings')"
          >
            View Bookings
          </button>

        </div>

      </div>


      <div class="card table-card">

        <div class="card-body">

          <h5 class="fw-bold">
            Recent Events
          </h5>

          <div class="table-responsive">

            <table class="table">

              <thead>

                <tr>
                  <th>Event</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Bookings</th>
                  <th></th>
                </tr>

              </thead>

              <tbody>

                <tr>

                  <td>
                    Digital Innovation Summit
                  </td>

                  <td>
                    12 Sep 2026
                  </td>

                  <td>
                    <span class="badge bg-success">
                      Published
                    </span>
                  </td>

                  <td>
                    120
                  </td>

                  <td>
                    <button
                      class="btn btn-sm btn-outline-primary"
                      onclick="showPage('eventDetails',1)"
                    >
                      View/Edit
                    </button>
                  </td>

                </tr>


                <tr>

                  <td>
                    Johannesburg Business Expo
                  </td>

                  <td>
                    24 Sep 2026
                  </td>

                  <td>
                    <span class="badge bg-warning text-dark">
                      Pending
                    </span>
                  </td>

                  <td>
                    0
                  </td>

                  <td>
                    <button
                      class="btn btn-sm btn-outline-primary"
                      onclick="showPage('manageEvents')"
                    >
                      View/Edit
                    </button>
                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  `;
}


function statCard(title, value, icon) {

  return `

    <div class="col-md-6 col-xl-3">

      <div class="card stat-card h-100">

        <div class="card-body">

          <div class="d-flex justify-content-between">

            <div>

              <p class="text-muted mb-1">
                ${title}
              </p>

              <h2 class="fw-bold mb-0">
                ${value}
              </h2>

            </div>

            <div class="stat-icon">

              <i class="bi ${icon}"></i>

            </div>

          </div>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   CREATE EVENT
================================ */

function renderCreateEvent() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <div class="d-flex justify-content-between mb-4">

        <div>

          <h1 class="fw-bold">
            Create Event
          </h1>

          <p class="text-muted">
            Enter event information.
          </p>

        </div>

        <button
          class="btn btn-outline-secondary"
          onclick="showPage('organizerDashboard')"
        >
          Back
        </button>

      </div>


      <div class="card table-card">

        <div class="card-body p-4">

          <form onsubmit="saveEvent(event)">

            <div class="row g-3">

              <div class="col-md-8">

                <label class="form-label">
                  Title
                </label>

                <input
                  class="form-control"
                  required
                >

              </div>


              <div class="col-md-4">

                <label class="form-label">
                  Attendee Capacity
                </label>

                <input
                  type="number"
                  class="form-control"
                  value="100"
                  required
                >

              </div>


              <div class="col-12">

                <label class="form-label">
                  Description
                </label>

                <textarea
                  class="form-control"
                  rows="4"
                  required
                ></textarea>

              </div>


              <div class="col-md-6">

                <label class="form-label">
                  Date
                </label>

                <input
                  type="date"
                  class="form-control"
                  required
                >

              </div>


              <div class="col-md-6">

                <label class="form-label">
                  Booking Closes
                </label>

                <input
                  type="date"
                  class="form-control"
                >

              </div>


              <div class="col-md-6">

                <label class="form-label">
                  Start Time
                </label>

                <input
                  type="time"
                  class="form-control"
                  required
                >

              </div>


              <div class="col-md-6">

                <label class="form-label">
                  End Time
                </label>

                <input
                  type="time"
                  class="form-control"
                  required
                >

              </div>


              <div class="col-md-8">

                <label class="form-label">
                  Location
                </label>

                <input
                  class="form-control"
                  required
                >

              </div>


              <div class="col-md-4">

                <label class="form-label">
                  Vendor Stands
                </label>

                <input
                  type="number"
                  class="form-control"
                  value="10"
                >

              </div>


              <div class="col-md-6">

                <label class="form-label">
                  Ticket Type
                </label>

                <input
                  class="form-control"
                  value="General Admission"
                >

              </div>


              <div class="col-md-6">

                <label class="form-label">
                  Price
                </label>

                <input
                  class="form-control"
                  placeholder="R 0.00"
                >

              </div>

            </div>


            <div class="mt-4">

              <button
                type="button"
                class="btn btn-outline-secondary me-2"
                onclick="saveDraft()"
              >
                SAVE DRAFT
              </button>

              <button
                class="btn btn-primary"
              >
                SUBMIT FOR APPROVAL
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  `;
}


function saveDraft() {

  alert(
    "Event saved as draft. Prototype only."
  );
}


function saveEvent(event) {

  event.preventDefault();

  alert(
    "Event submitted for approval. Prototype only."
  );

  showPage("manageEvents");
}


/* ==============================
   MANAGE EVENTS
================================ */

function renderManageEvents() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <div class="d-flex justify-content-between mb-4">

        <div>

          <h1 class="fw-bold">
            Manage Events
          </h1>

          <p class="text-muted">
            Manage events and their current status.
          </p>

        </div>

        <button
          class="btn btn-primary"
          onclick="showPage('createEvent')"
        >
          + Create Event
        </button>

      </div>


      <div class="card table-card">

        <div class="card-body">

          <div class="row mb-4">

            <div class="col-md-8">

              <input
                class="form-control"
                placeholder="Search events..."
              >

            </div>

            <div class="col-md-4">

              <select class="form-select">

                <option>
                  All Statuses
                </option>

                <option>
                  Published
                </option>

                <option>
                  Draft
                </option>

                <option>
                  Returned
                </option>

              </select>

            </div>

          </div>


          <div class="table-responsive">

            <table class="table">

              <thead>

                <tr>

                  <th>Title</th>
                  <th>Date</th>
                  <th>Bookings</th>
                  <th>Status</th>
                  <th>Actions</th>

                </tr>

              </thead>


              <tbody>

                <tr>

                  <td>
                    Digital Innovation Summit
                  </td>

                  <td>
                    12 Sep 2026
                  </td>

                  <td>
                    120
                  </td>

                  <td>
                    <span class="badge bg-success">
                      Published
                    </span>
                  </td>

                  <td>

                    <button
                      class="btn btn-sm btn-outline-primary"
                      onclick="showPage('eventDetails',1)"
                    >
                      View
                    </button>

                    <button
                      class="btn btn-sm btn-outline-secondary"
                      onclick="showPage('createEvent')"
                    >
                      Edit
                    </button>

                  </td>

                </tr>


                <tr>

                  <td>
                    Johannesburg Business Expo
                  </td>

                  <td>
                    24 Sep 2026
                  </td>

                  <td>
                    0
                  </td>

                  <td>
                    <span class="badge bg-warning text-dark">
                      Draft
                    </span>
                  </td>

                  <td>

                    <button
                      class="btn btn-sm btn-outline-secondary"
                      onclick="showPage('createEvent')"
                    >
                      Edit
                    </button>

                  </td>

                </tr>


                <tr>

                  <td>
                    Creative Arts Festival
                  </td>

                  <td>
                    03 Oct 2026
                  </td>

                  <td>
                    0
                  </td>

                  <td>
                    <span class="badge bg-danger">
                      Returned
                    </span>
                  </td>

                  <td>

                    <button
                      class="btn btn-sm btn-outline-danger"
                      onclick="alert('Administrator feedback: Please update event information.')"
                    >
                      View Feedback
                    </button>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   ORGANIZER BOOKINGS
================================ */

function renderOrganizerBookings() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <h1 class="fw-bold">
        Event Bookings
      </h1>

      <p class="text-muted">
        Digital Innovation Summit
      </p>


      <div class="card table-card mt-4">

        <div class="card-body">

          <div class="row mb-4">

            <div class="col-md-8">

              <input
                class="form-control"
                placeholder="Search attendee..."
              >

            </div>

            <div class="col-md-4">

              <select class="form-select">

                <option>
                  All
                </option>

                <option>
                  Confirmed
                </option>

                <option>
                  Cancelled
                </option>

              </select>

            </div>

          </div>


          <div class="table-responsive">

            <table class="table">

              <thead>

                <tr>

                  <th>Attendee</th>
                  <th>Email</th>
                  <th>Ticket Type</th>
                  <th>Status</th>
                  <th>Date</th>

                </tr>

              </thead>


              <tbody>

                <tr>

                  <td>
                    Alex Mokoena
                  </td>

                  <td>
                    alex@email.com
                  </td>

                  <td>
                    General
                  </td>

                  <td>
                    <span class="badge bg-success">
                      Confirmed
                    </span>
                  </td>

                  <td>
                    20 Aug 2026
                  </td>

                </tr>


                <tr>

                  <td>
                    Sam Dlamini
                  </td>

                  <td>
                    sam@email.com
                  </td>

                  <td>
                    VIP
                  </td>

                  <td>
                    <span class="badge bg-success">
                      Confirmed
                    </span>
                  </td>

                  <td>
                    21 Aug 2026
                  </td>

                </tr>

              </tbody>

            </table>

          </div>


          <p class="text-muted">
            Total bookings: 120 / Capacity: 150
          </p>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   ADMIN DASHBOARD
================================ */

function renderAdminDashboard() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <div class="dashboard-header">

        <h1 class="fw-bold">
          Administrator Dashboard
        </h1>

        <p class="text-muted">
          System oversight and administration.
        </p>

      </div>


      <div class="row g-4 mb-4">

        ${statCard(
          "Pending Events",
          "7",
          "bi-calendar-check"
        )}

        ${statCard(
          "Pending Vendors",
          "4",
          "bi-shop"
        )}

        ${statCard(
          "Users",
          "1,248",
          "bi-people"
        )}

        ${statCard(
          "Registrations",
          "3,486",
          "bi-ticket-perforated"
        )}

      </div>


      <div class="row g-3">

        <div class="col-md-6">

          <button
            class="btn btn-primary w-100 py-3"
            onclick="showPage('eventApproval')"
          >
            <i class="bi bi-check2-square"></i>
            Review Events
          </button>

        </div>


        <div class="col-md-6">

          <button
            class="btn btn-outline-primary w-100 py-3"
            onclick="showPage('vendorReview')"
          >
            <i class="bi bi-shop"></i>
            Vendor Applications
          </button>

        </div>


        <div class="col-md-6">

          <button
            class="btn btn-outline-primary w-100 py-3"
            onclick="showPage('users')"
          >
            <i class="bi bi-people"></i>
            Manage Users
          </button>

        </div>


        <div class="col-md-6">

          <button
            class="btn btn-outline-primary w-100 py-3"
            onclick="showPage('managementDashboard')"
          >
            <i class="bi bi-bar-chart"></i>
            Oversee Registrations
          </button>

        </div>

      </div>


      <div class="info-box mt-5">

        <h5>
          Recent Activity
        </h5>

        <ul class="list-group list-group-flush">

          <li class="list-group-item">
            New event submitted for approval.
          </li>

          <li class="list-group-item">
            Vendor application received.
          </li>

          <li class="list-group-item">
            New user registered.
          </li>

        </ul>

      </div>

    </div>
  `;
}


/* ==============================
   EVENT APPROVAL
================================ */

function renderEventApproval() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <h1 class="fw-bold">
        Review Event
      </h1>

      <p class="text-muted">
        Approve or return a submitted event.
      </p>


      <div class="card table-card mt-4">

        <div class="card-body p-4">

          <span class="badge bg-warning text-dark mb-3">
            Pending Approval
          </span>

          <h3>
            Johannesburg Business Expo
          </h3>


          <div class="row g-4 my-3">

            <div class="col-md-6">

              <strong>
                Organizer
              </strong>

              <p>
                Business Events Group
              </p>

            </div>


            <div class="col-md-6">

              <strong>
                Date
              </strong>

              <p>
                24 September 2026
              </p>

            </div>


            <div class="col-md-6">

              <strong>
                Location
              </strong>

              <p>
                Gallagher Convention Centre
              </p>

            </div>


            <div class="col-md-6">

              <strong>
                Capacity
              </strong>

              <p>
                500 attendees
              </p>

            </div>

          </div>


          <hr>


          <label class="form-label">
            Feedback for Organizer
          </label>

          <textarea
            class="form-control mb-4"
            rows="4"
            placeholder="Enter feedback..."
          ></textarea>


          <button
            class="btn btn-success me-2"
            onclick="alert('Event approved and published.')"
          >
            APPROVE & PUBLISH
          </button>


          <button
            class="btn btn-outline-danger"
            onclick="alert('Event returned for changes.')"
          >
            RETURN FOR CHANGES
          </button>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   USERS
================================ */

function renderUsers() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <div class="d-flex justify-content-between mb-4">

        <div>

          <h1 class="fw-bold">
            Manage Users
          </h1>

          <p class="text-muted">
            Manage accounts and user roles.
          </p>

        </div>

        <button
          class="btn btn-primary"
          onclick="showPage('register')"
        >
          + Create User
        </button>

      </div>


      <div class="card table-card">

        <div class="card-body">

          <div class="row mb-4">

            <div class="col-md-6">

              <input
                class="form-control"
                placeholder="Search users..."
              >

            </div>


            <div class="col-md-3">

              <select class="form-select">

                <option>
                  All Roles
                </option>

                <option>
                  Organizer
                </option>

                <option>
                  Attendee
                </option>

                <option>
                  Vendor
                </option>

              </select>

            </div>


            <div class="col-md-3">

              <select class="form-select">

                <option>
                  All Status
                </option>

                <option>
                  Active
                </option>

                <option>
                  Inactive
                </option>

              </select>

            </div>

          </div>


          <div class="table-responsive">

            <table class="table">

              <thead>

                <tr>

                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>

                </tr>

              </thead>


              <tbody>

                <tr>

                  <td>
                    Jordan Smith
                  </td>

                  <td>
                    jordan@email.com
                  </td>

                  <td>
                    Organizer
                  </td>

                  <td>
                    <span class="badge bg-success">
                      Active
                    </span>
                  </td>

                  <td>

                    <button class="btn btn-sm btn-outline-primary">
                      View
                    </button>

                    <button class="btn btn-sm btn-outline-secondary">
                      Edit
                    </button>

                    <button class="btn btn-sm btn-outline-danger">
                      Deactivate
                    </button>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   VENDOR OPPORTUNITIES
================================ */

function renderVendorOpportunities() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <h1 class="fw-bold">
        Vendor Opportunities
      </h1>

      <p class="text-muted">
        Find events with available vendor stands.
      </p>


      <div class="info-box mb-4">

        <input
          class="form-control"
          placeholder="Search events..."
        >

      </div>


      <div class="row g-4">

        ${events.map(event => `

          <div class="col-md-6">

            <div class="card vendor-card">

              <div class="card-body">

                <span class="event-category">
                  ${event.category}
                </span>

                <h4>
                  ${event.title}
                </h4>

                <p class="text-muted">

                  <i class="bi bi-calendar"></i>
                  ${event.date}

                </p>

                <p>
                  <strong>
                    ${event.vendors}
                  </strong>
                  vendor stands available
                </p>

                <p class="text-muted">
                  Standard stand
                </p>

                <button
                  class="btn btn-primary"
                  onclick="showPage('vendorApplication', ${event.id})"
                >
                  View / Apply
                </button>

              </div>

            </div>

          </div>

        `).join("")}

      </div>

    </div>
  `;
}


/* ==============================
   VENDOR APPLICATION
================================ */

function renderVendorApplication(eventId) {

  const event =
    events.find(item => item.id === eventId);


  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <div class="card auth-card">

        <div class="card-body p-5">

          <h2 class="fw-bold">
            Apply for a Vendor Stand
          </h2>

          <p class="text-muted">
            ${event ? event.title : ""}
          </p>


          <form onsubmit="submitVendorApplication(event)">

            <div class="mb-3">

              <label class="form-label">
                Company Name
              </label>

              <input
                class="form-control"
                required
              >

            </div>


            <div class="mb-3">

              <label class="form-label">
                Registration Number
              </label>

              <input
                class="form-control"
              >

            </div>


            <div class="mb-3">

              <label class="form-label">
                Contact Person
              </label>

              <input
                class="form-control"
                required
              >

            </div>


            <div class="mb-3">

              <label class="form-label">
                Email / Phone
              </label>

              <input
                class="form-control"
                required
              >

            </div>


            <div class="mb-3">

              <label class="form-label">
                What are you selling?
              </label>

              <textarea
                class="form-control"
                rows="3"
              ></textarea>

            </div>


            <div class="mb-4">

              <label class="form-label">
                Requested Stand Type
              </label>

              <select class="form-select">

                <option>
                  Standard Stand
                </option>

                <option>
                  Premium Stand
                </option>

              </select>

            </div>


            <button
              class="btn btn-primary"
            >
              SUBMIT APPLICATION
            </button>

            <button
              type="button"
              class="btn btn-outline-secondary"
              onclick="showPage('vendors')"
            >
              CANCEL
            </button>

          </form>

        </div>

      </div>

    </div>
  `;
}


function submitVendorApplication(event) {

  event.preventDefault();

  alert(
    "Vendor application submitted successfully."
  );

  showPage("vendorStatus");
}


/* ==============================
   VENDOR STATUS
================================ */

function renderVendorStatus() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <h1 class="fw-bold">
        Vendor Application
      </h1>

      <p class="text-muted">
        Johannesburg Business Expo
      </p>


      <div class="card table-card">

        <div class="card-body p-4">

          <div class="row g-4">

            <div class="col-md-4">

              <strong>
                Company
              </strong>

              <p>
                Example Trading
              </p>

            </div>


            <div class="col-md-4">

              <strong>
                Stand
              </strong>

              <p>
                Standard Stand
              </p>

            </div>


            <div class="col-md-4">

              <strong>
                Payment
              </strong>

              <p>

                <span class="badge bg-warning text-dark">
                  Pending
                </span>

              </p>

            </div>

          </div>


          <hr>


          <h4>
            Staff Members
          </h4>


          <div class="table-responsive">

            <table class="table">

              <thead>

                <tr>

                  <th>Name</th>
                  <th>Email</th>
                  <th>Access Status</th>
                  <th></th>

                </tr>

              </thead>

              <tbody>

                <tr>

                  <td>
                    Thandi Nkosi
                  </td>

                  <td>
                    thandi@email.com
                  </td>

                  <td>
                    Active
                  </td>

                  <td>

                    <button class="btn btn-sm btn-outline-secondary">
                      Edit
                    </button>

                    <button class="btn btn-sm btn-outline-danger">
                      Remove
                    </button>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>


          <button
            class="btn btn-outline-primary"
            onclick="alert('Staff member form opened.')"
          >
            + Add Staff Member
          </button>


          <button
            class="btn btn-outline-secondary"
            onclick="alert('Invoice opened.')"
          >
            View Invoice
          </button>


          <button
            class="btn btn-primary"
            onclick="alert('Payment process started.')"
          >
            Make Payment
          </button>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   VENDOR REVIEW
================================ */

function renderVendorReview() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <h1 class="fw-bold">
        Review Vendor Application
      </h1>

      <p class="text-muted">
        Administrator vendor application review.
      </p>


      <div class="card table-card mt-4">

        <div class="card-body p-4">

          <h3>
            Example Trading
          </h3>

          <p>
            <strong>
              Registration Number:
            </strong>
            2026/123456/07
          </p>

          <p>
            <strong>
              Products:
            </strong>
            Business services and promotional products
          </p>

          <p>
            <strong>
              Requested Stand:
            </strong>
            Standard Stand
          </p>

          <p>
            <strong>
              Event:
            </strong>
            Johannesburg Business Expo
          </p>


          <hr>


          <label class="form-label">
            Reason / Feedback
          </label>

          <textarea
            class="form-control mb-4"
            rows="4"
          ></textarea>


          <button
            class="btn btn-success me-2"
            onclick="alert('Vendor application approved.')"
          >
            APPROVE
          </button>


          <button
            class="btn btn-outline-danger"
            onclick="alert('Vendor application rejected.')"
          >
            REJECT
          </button>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   MANAGEMENT DASHBOARD
================================ */

function renderManagementDashboard() {

  document.getElementById("app").innerHTML = `

    <div class="container py-5">

      <div class="dashboard-header">

        <h1 class="fw-bold">
          Management Dashboard
        </h1>

        <p class="text-muted">
          High-level event management summaries.
        </p>

      </div>


      <ul class="nav nav-pills mb-4">

        <li class="nav-item">
          <button class="nav-link active">
            Events
          </button>
        </li>

        <li class="nav-item">
          <button class="nav-link">
            Bookings
          </button>
        </li>

        <li class="nav-item">
          <button class="nav-link">
            Attendance
          </button>
        </li>

        <li class="nav-item">
          <button class="nav-link">
            Revenue
          </button>
        </li>

        <li class="nav-item">
          <button class="nav-link">
            Vendors
          </button>
        </li>

      </ul>


      <div class="row g-4 mb-4">

        ${statCard(
          "Upcoming Events",
          "24",
          "bi-calendar-event"
        )}

        ${statCard(
          "Total Bookings",
          "3,486",
          "bi-ticket-perforated"
        )}

        ${statCard(
          "Revenue",
          "R 842k",
          "bi-cash-stack"
        )}

        ${statCard(
          "Vendor Participation",
          "68%",
          "bi-shop"
        )}

      </div>


      <div class="card table-card">

        <div class="card-body">

          <h5 class="fw-bold mb-4">
            Management Filters
          </h5>


          <div class="row g-3">

            <div class="col-md-6">

              <label class="form-label">
                Select Event
              </label>

              <select class="form-select">

                <option>
                  All Events
                </option>

                ${events.map(event => `
                  <option>
                    ${event.title}
                  </option>
                `).join("")}

              </select>

            </div>


            <div class="col-md-3">

              <label class="form-label">
                From
              </label>

              <input
                type="date"
                class="form-control"
              >

            </div>


            <div class="col-md-3">

              <label class="form-label">
                To
              </label>

              <input
                type="date"
                class="form-control"
              >

            </div>

          </div>

        </div>

      </div>

    </div>
  `;
}


/* ==============================
   START APPLICATION
================================ */

showPage("events");

/* ============================================================
   EVENT ASSISTANT CHATBOT
   Add this to the bottom of script.js
   ============================================================ */


/* ============================================================
   OPEN / CLOSE CHATBOT
   ============================================================ */

function toggleChatbot() {

  const chatbot =
    document.getElementById("chatbotWindow");

  chatbot.classList.toggle("active");


  if (chatbot.classList.contains("active")) {

    setTimeout(() => {

      document
        .getElementById("chatbotInput")
        .focus();

    }, 200);

  }

}


/* ============================================================
   SEND QUICK QUESTION
   ============================================================ */

function sendQuickMessage(message) {

  document
    .getElementById("chatbotInput")
    .value = message;

  sendChatMessage();

}


/* ============================================================
   ENTER KEY
   ============================================================ */

function handleChatKey(event) {

  if (event.key === "Enter") {

    event.preventDefault();

    sendChatMessage();

  }

}


/* ============================================================
   SEND MESSAGE
   ============================================================ */

function sendChatMessage() {

  const input =
    document.getElementById("chatbotInput");

  const message =
    input.value.trim();


  if (!message) {
    return;
  }


  /* ADD USER MESSAGE */

  addChatMessage(
    message,
    "user"
  );


  input.value = "";


  /* SHOW TYPING */

  showTyping();


  /* SIMULATE ASSISTANT RESPONSE */

  setTimeout(() => {

    removeTyping();

    const response =
      generateBotResponse(message);

    addChatMessage(
      response,
      "bot"
    );

  }, 600);

}


/* ============================================================
   ADD CHAT MESSAGE
   ============================================================ */

function addChatMessage(message, sender) {

  const container =
    document.getElementById(
      "chatbotMessages"
    );


  const messageElement =
    document.createElement("div");


  if (sender === "user") {

    messageElement.className =
      "chat-message user-message";

    messageElement.innerHTML = `

      <div class="message-content">

        <strong>You</strong>

        <p class="mb-0">
          ${escapeChatHTML(message)}
        </p>

      </div>

    `;

  } else {

    messageElement.className =
      "chat-message bot-message";

    messageElement.innerHTML = `

      <div class="message-icon">

        <i class="bi bi-robot"></i>

      </div>


      <div class="message-content">

        <strong>Event Assistant</strong>

        <p class="mb-0">
          ${message}
        </p>

      </div>

    `;

  }


  container.appendChild(
    messageElement
  );


  scrollChatToBottom();

}


/* ============================================================
   TYPING INDICATOR
   ============================================================ */

function showTyping() {

  const container =
    document.getElementById(
      "chatbotMessages"
    );


  const typing =
    document.createElement("div");


  typing.id = "typingIndicator";

  typing.className =
    "chat-message bot-message";


  typing.innerHTML = `

    <div class="message-icon">

      <i class="bi bi-robot"></i>

    </div>


    <div class="message-content">

      <div class="typing-message">

        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>

      </div>

    </div>

  `;


  container.appendChild(typing);

  scrollChatToBottom();

}


function removeTyping() {

  const typing =
    document.getElementById(
      "typingIndicator"
    );


  if (typing) {

    typing.remove();

  }

}


/* ============================================================
   SCROLL CHAT
   ============================================================ */

function scrollChatToBottom() {

  const container =
    document.getElementById(
      "chatbotMessages"
    );


  container.scrollTop =
    container.scrollHeight;

}


/* ============================================================
   CHATBOT RESPONSE ENGINE
   ============================================================ */

function generateBotResponse(message) {

  const text =
    message.toLowerCase();


  /* --------------------------------
     GREETING
  -------------------------------- */

  if (
    text.includes("hello") ||
    text.includes("hi") ||
    text.includes("hey")
  ) {

    return `
      Hello! 👋<br><br>

      Welcome to the Event Management System.
      I can help you with events, bookings,
      vendors and account questions.
    `;

  }


  /* --------------------------------
     AVAILABLE EVENTS
  -------------------------------- */

  if (
    text.includes("available event") ||
    text.includes("what event") ||
    text.includes("events available") ||
    text.includes("upcoming event")
  ) {

    return `
      <strong>Here are some upcoming events:</strong><br><br>

      📅 <strong>Digital Innovation Summit</strong><br>
      12 September 2026<br>
      Sandton Convention Centre<br><br>

      📅 <strong>Johannesburg Business Expo</strong><br>
      24 September 2026<br>
      Gallagher Convention Centre<br><br>

      📅 <strong>Creative Arts Festival</strong><br>
      03 October 2026<br>
      Maboneng Precinct
    `;

  }


  /* --------------------------------
     BOOKING
  -------------------------------- */

  if (
    text.includes("book") ||
    text.includes("booking") ||
    text.includes("reserve")
  ) {

    return `
      Booking an event is easy! 🎟️<br><br>

      <strong>Step 1:</strong>
      Find an event from the Events page.<br><br>

      <strong>Step 2:</strong>
      Click <strong>View Details</strong>.<br><br>

      <strong>Step 3:</strong>
      Click <strong>Book a Place</strong>.<br><br>

      <strong>Step 4:</strong>
      Confirm your ticket details.<br><br>

      After confirmation, your booking reference
      will be displayed.
    `;

  }


  /* --------------------------------
     CANCEL BOOKING
  -------------------------------- */

  if (
    text.includes("cancel") ||
    text.includes("cancellation")
  ) {

    return `
      You can cancel a confirmed booking from
      <strong>My Bookings</strong>.<br><br>

      Find the booking you want to cancel and
      click the <strong>Cancel</strong> button.<br><br>

      The booking status will then change to
      <strong>Cancelled</strong>.
    `;

  }


  /* --------------------------------
     MY BOOKINGS
  -------------------------------- */

  if (
    text.includes("my booking") ||
    text.includes("my tickets") ||
    text.includes("booking status")
  ) {

    return `
      You can view your bookings by selecting
      <strong>My Bookings</strong> from the navigation menu.<br><br>

      You will see:<br>

      • Event name<br>
      • Event date<br>
      • Location<br>
      • Booking reference<br>
      • Booking status
    `;

  }


  /* --------------------------------
     VENDOR
  -------------------------------- */

  if (
    text.includes("vendor") ||
    text.includes("stall") ||
    text.includes("stand")
  ) {

    return `
      Vendors can apply for available event stands. 🏪<br><br>

      Go to <strong>Vendors</strong> in the navigation
      menu and select an event with available
      vendor stands.<br><br>

      You can then submit a vendor application
      with your company information.
    `;

  }


  /* --------------------------------
     VENDOR APPLICATION
  -------------------------------- */

  if (
    text.includes("vendor application") ||
    text.includes("apply as vendor") ||
    text.includes("become a vendor")
  ) {

    return `
      To become a vendor:<br><br>

      <strong>1.</strong>
      Open the Vendors page.<br>

      <strong>2.</strong>
      Select an event.<br>

      <strong>3.</strong>
      Click <strong>View / Apply</strong>.<br>

      <strong>4.</strong>
      Complete your company information.<br>

      <strong>5.</strong>
      Submit the application.<br><br>

      An administrator can then review your
      application.
    `;

  }


  /* --------------------------------
     CREATE EVENT
  -------------------------------- */

  if (
    text.includes("create event") ||
    text.includes("organize event") ||
    text.includes("organiser") ||
    text.includes("organizer")
  ) {

    return `
      Organizers can create events through the
      <strong>Organizer Dashboard</strong>.<br><br>

      From there you can:<br>

      • Create an event<br>
      • Save a draft<br>
      • Submit an event for approval<br>
      • Manage events<br>
      • View bookings
    `;

  }


  /* --------------------------------
     ADMIN
  -------------------------------- */

  if (
    text.includes("admin") ||
    text.includes("administrator")
  ) {

    return `
      Administrators oversee the Event Management
      System.<br><br>

      They can:<br>

      • Review submitted events<br>
      • Approve or return events<br>
      • Review vendor applications<br>
      • Manage users<br>
      • Monitor registrations
    `;

  }


  /* --------------------------------
     LOGIN
  -------------------------------- */

  if (
    text.includes("login") ||
    text.includes("log in") ||
    text.includes("sign in")
  ) {

    return `
      To log in, click the
      <strong>Login</strong> button in the navigation bar.<br><br>

      Enter your email and password and select
      <strong>LOG IN</strong>.
    `;

  }


  /* --------------------------------
     REGISTER
  -------------------------------- */

  if (
    text.includes("register") ||
    text.includes("create account") ||
    text.includes("sign up")
  ) {

    return `
      To create an account, click
      <strong>Create Account</strong> in the navigation bar.<br><br>

      Enter your personal information,
      email address and password, then submit
      the registration form.
    `;

  }


  /* --------------------------------
     PAYMENT
  -------------------------------- */

  if (
    text.includes("payment") ||
    text.includes("pay") ||
    text.includes("price") ||
    text.includes("cost")
  ) {

    return `
      Event prices depend on the individual event. 💳<br><br>

      Free events do not require payment.
      Paid events will display the ticket price
      when you view the event details.
    `;

  }


  /* --------------------------------
     LOCATION
  -------------------------------- */

  if (
    text.includes("where") ||
    text.includes("location") ||
    text.includes("venue")
  ) {

    return `
      Event locations are displayed on each
      event's details page.<br><br>

      Current prototype locations include
      Sandton Convention Centre,
      Gallagher Convention Centre and
      Maboneng Precinct.
    `;

  }


  /* --------------------------------
     HELP
  -------------------------------- */

  if (
    text.includes("help") ||
    text.includes("what can you do")
  ) {

    return `
      I can help with:<br><br>

      🎟️ Event bookings<br>
      📅 Finding events<br>
      ❌ Cancelling bookings<br>
      🏪 Vendor applications<br>
      👤 Account registration<br>
      🔐 Login<br>
      📊 Organizer dashboards<br>
      ⚙️ Administrator functions<br>
      💳 Payments and tickets
    `;

  }


  /* --------------------------------
     DEFAULT RESPONSE
  -------------------------------- */

  return `
    I'm not sure I understand that question yet. 🤔<br><br>

    Try asking me something like:<br><br>

    • <strong>What events are available?</strong><br>
    • <strong>How do I book an event?</strong><br>
    • <strong>How do I cancel my booking?</strong><br>
    • <strong>How can I become a vendor?</strong><br>
    • <strong>How do I create an event?</strong>
  `;

}


/* ============================================================
   SECURITY
   Prevent HTML injection from user messages
   ============================================================ */

function escapeChatHTML(text) {

  const div =
    document.createElement("div");

  div.textContent = text;

  return div.innerHTML;

}