import { useState } from "react";

function GuestCard({
  guest,
  toggleRSVP,
  removeGuest,
  updateGuest,
}) 
{ const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(guest.name);
  const [editEmail, setEditEmail] = useState(guest.email);

  const saveChanges = () => {
    updateGuest(guest.id, {
    name: editName,
     email: editEmail,
    });
    setEditing(false);
};

return (
    <div
      className={
        guest.rsvp
          ? "guest-card confirmed"
          : "guest-card"
      }
    >

      {editing ? (
        <>
          <input value={editName} onChange={(e) => setEditName(e.target.value)} />

          <input value={editEmail} onChange={(e) => setEditEmail(e.target.value)}  />

          <button onClick={saveChanges}>
            Save
          </button>
        </> ) :
         (
        <>
          <h3>{guest.name}</h3> 
          <p>{guest.email}</p>
          <p>
            RSVP:
            {guest.rsvp
              ? " Confirmed"
              : " Not Confirmed"}
          </p>

          <div className="buttons">
            <button onClick={() =>
                toggleRSVP(guest.id)  }>
              Confirm
            </button>

            <button
              onClick={() =>
                setEditing(true)}
            >
              Edit
            </button>

            <button onClick={() => removeGuest(guest.id) }>
              Remove
            </button>

          </div>
        </>
      )}
    </div>
  );
}

export default GuestCard;