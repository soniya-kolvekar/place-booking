'use client';
import bookingStore from "../data-store/booking-store";
import { useRouter } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();
  const { bookings } = bookingStore();

  const latest = bookings && bookings.length ? bookings[bookings.length - 1] : null;

  return (
    <div className="min-h-screen bg-[rgba(250,250,252,1)] p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-[rgba(235,250,245,1)] border rounded-2xl p-6">
          <h1 className="text-2xl font-semibold text-green-700 mb-2">Booking Successful!</h1>

          {!latest ? (
            <div className="text-slate-600">No booking found. <button onClick={() => router.push("/display-places")} className="underline">Explore places</button></div>
          ) : (
            <div className="space-y-2 text-slate-700">
              <div><strong>Place:</strong> {latest.place}</div>
              <div><strong>Name:</strong> {latest.name}</div>
              <div><strong>Age:</strong> {latest.age}</div>
              <div><strong>Phone:</strong> {latest.phone}</div>
              <div className="text-xs text-slate-500">Booked at: {new Date(latest.bookedAt).toLocaleString()}</div>
            </div>
          )}

          <div className="mt-4">
            <button
              onClick={() => router.push("/")}
              className="py-2 px-4 rounded-lg bg-[rgba(220,235,255,0.9)] border"
            >
              Book another place
            </button>
          </div>
        </div>
        {bookings && bookings.length > 1 && (
          <div className="bg-[rgba(255,250,245,1)] border rounded-2xl p-6">
            <h2 className="text-lg font-medium text-slate-800 mb-3">Previous bookings</h2>
            <div className="space-y-3">
              {bookings
                .slice(0)
                .reverse()
                .map((b, idx) => (
                  <div key={idx} className="border rounded p-3 bg-white">
                    <div className="text-sm text-slate-700"><strong>{b.place}</strong></div>
                    <div className="text-xs text-slate-600">{b.name} • {b.age} • {b.phone}</div>
                    <div className="text-xs text-slate-400 mt-1">{new Date(b.bookedAt).toLocaleString()}</div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
