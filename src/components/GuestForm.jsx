import { useState } from "react";

function GuestForm({ addGuest }) {
  const [name, setName] = useState("");
   const [email, setEmail] = useState("");

const handleSubmit = (e) => {
     e.preventDefault();

const newGuest = {
    id: Date.now(),
    name,
    email,
    rsvp: false,
    };

console.log(newGuest);

addGuest(newGuest);
  setName("");
  setEmail("");
  };

return (
    <form className="guest-form" onSubmit={handleSubmit}>
    <input type="text" placeholder="Guest Name" value={name} onChange={(e) => setName(e.target.value)} required />
    <input type="email"  placeholder="Guest Email" value={email}  onChange={(e) => setEmail(e.target.value)}  required />

 <button type="submit">
    Add Guest
 </button>
 </form>
  );
}

export default GuestForm;