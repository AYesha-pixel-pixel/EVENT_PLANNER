function Summary({ guests }) {
  const confirmed = guests.filter(
    (guest) => guest.rsvp).length;
  const unconfirmed =
    guests.length - confirmed;

return (
    <div className="summary">
      <div className="summary-card">
        <h2>{guests.length}</h2>
        <p>Total Guests</p>
      </div>

      <div className="summary-card">
        <h2>{confirmed}</h2>
        <p>Confirmed</p>
      </div>

      <div className="summary-card">
        <h2>{unconfirmed}</h2>
        <p>Unconfirmed</p>
      </div>
</div> );
}

export default Summary;