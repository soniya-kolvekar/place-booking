'use client';
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import bookingStore from "../data-store/booking-store";

export default function FillDetailsPage() {
  const router = useRouter();
  const { selectedPlace, setUserDetails, addBooking } = bookingStore();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (!selectedPlace) {
      router.replace("/display-places");
    }
  }, [selectedPlace]);

  return (
    <div className="min-h-screen bg-[rgba(250,250,252,1)] p-8">
      <div className="max-w-md mx-auto bg-[rgba(252,249,255,1)] border rounded-2xl p-8">
        <h1 className="text-2xl font-semibold text-slate-800 mb-2">Booking</h1>
        <p className="text-sm text-slate-600 mb-4">Selected place: <span className="font-medium">{selectedPlace}</span></p>

        <label className="block text-slate-700 text-sm mb-1">Name</label>
        <input
          className="w-full p-2 mb-3 rounded border"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="block text-slate-700 text-sm mb-1">Age</label>
        <input
          className="w-full p-2 mb-3 rounded border"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <label className="block text-slate-700 text-sm mb-1">Phone</label>
        <input
          className="w-full p-2 mb-4 rounded border"
          placeholder="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button
          onClick={() => {
            setUserDetails({ name, age, phone });
            addBooking({
              place: selectedPlace,
              name,
              age,
              phone,
              bookedAt: new Date().toISOString(),
            });
            router.push("/success");
          }}
          className="w-full py-2 rounded-lg bg-[rgba(203,230,230,0.9)] text-slate-800 font-medium border"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}
