import { useState, useEffect } from "react";
import GuestForm from "./components/GuestForm";
import GuestList from "./components/GuestList";
import Summary from "./components/Summary";
import "./App.css";

function App() {
  const [guests, setGuests] = useState([
{
  id: 1,
   name: "Ayesha",
  email: "ayesha@gmail.com",
  rsvp: true,
},
{
  id: 2,
  name: "Romaisa",
  mail: "romaisa@gmail.com",
  rsvp: false,
},
  ]);

  //useEffect for delayed state update observation
useEffect(() => {
    console.log("Updated Guests:", guests);
}, [guests]);

const addGuest = (guest) => {
setGuests([...guests, guest]);

console.log(guests); // old state shown here
  };

//toggle RSVP
const toggleRSVP = (id) => {
  setGuests((prevGuests) =>
    prevGuests.map((guest) =>
      guest.id === id
          ? { ...guest, rsvp: !guest.rsvp }
          : guest
      )
    );
  };

  //remove Guest
const removeGuest = (id) => {
  setGuests(guests.filter((guest) => guest.id !== id));
  };

  //edit Guest
const updateGuest = (id, updatedGuest) => {
setGuests(
  guests.map((guest) =>
      guest.id === id
          ? { ...guest, ...updatedGuest }
          : guest
      )
    );
  };

return (
  <div className="app">

      <div className="hero">
        <h1>Event Planner</h1>
        <p>RSVP Guest Management</p>
      </div>

       <Summary guests={guests} />

      <GuestForm addGuest={addGuest} />

    <GuestList
        guests={guests}
        toggleRSVP={toggleRSVP}
        removeGuest={removeGuest}
        updateGuest={updateGuest}
      />

    </div>
  );
}

export default App;