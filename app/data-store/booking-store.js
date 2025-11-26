import { create } from "zustand";

const bookingStore = create((set) => ({
  selectedPlace: null,
  userDetails: {},
  bookings: [],

  setSelectedPlace: (place) => set({ selectedPlace: place }),
  setUserDetails: (details) => set({ userDetails: details }),

  addBooking: (booking) =>
    set((state) => ({
      bookings: [...state.bookings, booking],
    })),
}));

export default bookingStore;
