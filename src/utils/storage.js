// small storage helper used across app
const USERS_KEY = "cr_users_v1";
const SESSION_KEY = "cr_session_v1";
const BOOKINGS_KEY = "cr_bookings_v1";

const read = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; }
};
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const uid = () => Math.random().toString(36).slice(2, 9);

export const storage = {
  // users
  getUsers(){ return read(USERS_KEY, []); },
  saveUsers(list){ write(USERS_KEY, list); },

  register({name, email, password}){
    const users = this.getUsers();
    if(users.some(u => u.email.toLowerCase() === email.toLowerCase())) return { ok:false, message:"Email already in use" };
    const user = { id: uid(), name, email, password, createdAt: new Date().toISOString() };
    users.push(user); this.saveUsers(users);
    write(SESSION_KEY, user); // auto-login after register
    return { ok:true, user };
  },

  login({email, password}){
    const users = this.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if(!user) return { ok:false, message:"Invalid credentials" };
    write(SESSION_KEY, user);
    return { ok:true, user };
  },

  logout(){ localStorage.removeItem(SESSION_KEY); },

  getSession(){ return read(SESSION_KEY, null); },

  // bookings
  getBookings(){ return read(BOOKINGS_KEY, []); },
  saveBookings(list){ write(BOOKINGS_KEY, list); },

  createBooking({ userId, carId, carName, pickup, dropoff, days, total, location }){
    const list = this.getBookings();
    const b = { id: uid(), userId, carId, carName, pickup, dropoff, days, total, location, status: "Confirmed", createdAt: new Date().toISOString() };
    list.push(b); this.saveBookings(list);
    return b;
  },

  getBookingsByUser(userId){ return this.getBookings().filter(b => b.userId === userId); },

  updateBookingStatus(id, status){
    const list = this.getBookings();
    const idx = list.findIndex(b => b.id === id);
    if(idx !== -1){ list[idx].status = status; this.saveBookings(list); }
  }
};
