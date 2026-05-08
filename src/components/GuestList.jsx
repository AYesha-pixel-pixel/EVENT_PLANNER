import GuestCard from "./GuestCard";

function GuestList({
  guests,
  toggleRSVP,
  removeGuest,
  updateGuest,
}) {
   if (guests.length === 0) {
    return (
      <p className="empty">
        No guests added yet.
      </p>
    );
}

 return (
    <div className="guest-list">
      {guests.map((guest) => (
        <GuestCard key={guest.id} guest={guest} toggleRSVP={toggleRSVP} removeGuest={removeGuest} updateGuest={updateGuest}  />
      ))}
 </div>
  );
}

export default GuestList;