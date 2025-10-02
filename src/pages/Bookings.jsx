import React, { useEffect, useState } from "react";
import { storage } from "../utils/storage";
import "./Bookings.css";

export default function Bookings(){
  const session = storage.getSession();
  const [list, setList] = useState([]);

  useEffect(()=> {
    if(session) setList(storage.getBookingsByUser(session.id));
  }, [session]);

  const cancel = (id) => {
    if(!confirm("Cancel this booking?")) return;
    storage.updateBookingStatus(id, "Cancelled");
    setList(storage.getBookingsByUser(session.id));
  }

  return (
    <div className="container" style={{paddingTop:28}}>
      <div className="h2">My Bookings</div>
      {!list.length && <div className="card">No bookings yet. Book a car from the Cars page.</div>}
      {!!list.length && (
        <div className="card mt-12">
          <table className="book-table">
            <thead>
              <tr>
                <th>Car</th><th>Pickup</th><th>Dropoff</th><th>Days</th><th>Total</th><th>Status</th><th></th>
              </tr>
            </thead>
            <tbody>
              {list.map(b => (
                <tr key={b.id}>
                  <td>{b.carName}</td>
                  <td>{b.pickup}</td>
                  <td>{b.dropoff}</td>
                  <td>{b.days}</td>
                  <td>₹{b.total}</td>
                  <td><span className={`status ${b.status.toLowerCase()}`}>{b.status}</span></td>
                  <td>{b.status !== "Cancelled" && <button className="btn danger" onClick={()=>cancel(b.id)}>Cancel</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
