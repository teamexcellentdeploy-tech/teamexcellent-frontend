import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { submitEnrollment } from "../lib/enrollmentApi";

const classes = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11 (Engineering)",
  "Class 11 (Medical)",
  "Class 12 (Engineering)",
  "Class 12 (Medical)",
  "Class 12 Pass (Engineering)",
  "Class 12 Pass (Medical)",
];

const fieldClass =
  "mt-1 block min-h-11 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-2.5 py-2 text-base text-zinc-900 focus:border-[#522871] focus:outline-none focus:ring-2 focus:ring-[#522871]/20 sm:mt-1.5 sm:px-3 sm:py-2.5";

export default function TematEnrollmentForm({ onClose }) {
  const dialogRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;

    const fields = new FormData(event.currentTarget);
    const fullName = String(fields.get("fullName") ?? "").trim();
    const mobileNumber = String(fields.get("mobileNumber") ?? "").trim();
    const city = String(fields.get("city") ?? "").trim();
    const currentClass = String(fields.get("currentClass") ?? "");
    const email = String(fields.get("email") ?? "").trim();

    if (!/^[a-zA-Z\s]{3,50}$/.test(fullName)) {
      setError("Enter a name with 3 to 50 letters.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^[a-zA-Z\s]{2,50}$/.test(city)) {
      setError("Enter a city name with 2 to 50 letters.");
      return;
    }
    if (email && !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      await submitEnrollment({
        fullName,
        mobileNumber,
        city,
        email,
        currentClass,
        course: "TE-MAT (" + currentClass + ")",
        query: "Registered through TE-MAT Scholarship Popup",
      });
      setSubmitted(true);
    } catch (error) {
      console.error("TE-MAT registration failed:", error);
      setError("We couldn’t complete your registration. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="te-mat-registration-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { top, bottom, left, right } = event.currentTarget.getBoundingClientRect();
        if (
          event.clientY < top || event.clientY > bottom ||
          event.clientX < left || event.clientX > right
        ) {
          event.currentTarget.close();
        }
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-zinc-200 bg-white p-0 text-zinc-900 shadow-2xl backdrop:bg-[#20172a]/55"
    >
      <div className="relative">
        <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white px-4 py-3.5 pr-14 sm:px-7 sm:py-5 sm:pr-16">
          <button
            type="button"
            aria-label="Close TE-MAT registration"
            onClick={() => dialogRef.current?.close()}
            className="absolute right-2 top-2 inline-flex size-11 items-center justify-center rounded-full text-zinc-600 hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-[#522871] sm:right-4 sm:top-4"
          >
            <X size={20} aria-hidden="true" />
          </button>
          <h2 id="te-mat-registration-title" className="text-lg font-bold tracking-tight text-[#522871] sm:text-2xl">
            TE-MAT Scholarship Test
          </h2>
          <p className="mt-1 text-sm leading-snug text-zinc-600">
            Free registration. Up to 100% off tuition.
          </p>
        </header>

        {submitted ? (
          <div className="space-y-4 px-5 py-6 sm:px-7">
            <div role="status">
              <h3 className="text-lg font-semibold">Registration confirmed</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600">
                Our admissions team will contact you with the test date and reporting time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="rounded-lg bg-[#522871] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#43205d]"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 px-4 py-4 sm:space-y-4 sm:px-7 sm:py-5">
            <div className="grid grid-cols-2 gap-x-3 gap-y-2.5 sm:gap-x-4 sm:gap-y-3.5">
              <label className="text-sm font-medium">
                Full name
                <input name="fullName" autoComplete="name" maxLength={50} required className={fieldClass} />
              </label>
              <label className="text-sm font-medium">
                Mobile number
                <input name="mobileNumber" type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10} required className={fieldClass} />
              </label>
              <label className="col-span-2 text-sm font-medium">
                Current class
                <select name="currentClass" defaultValue="" required className={fieldClass}>
                  <option value="" disabled>Select class</option>
                  {classes.map((currentClass) => (
                    <option key={currentClass} value={currentClass}>{currentClass}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm font-medium">
                City
                <input name="city" autoComplete="address-level2" maxLength={50} required className={fieldClass} />
              </label>
              <label className="text-sm font-medium">
                Email <span className="font-normal text-zinc-500">(optional)</span>
                <input name="email" type="email" autoComplete="email" className={fieldClass} />
              </label>
            </div>

            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="min-h-11 w-full rounded-lg bg-[#522871] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#43205d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#522871] disabled:opacity-60"
            >
              {loading ? "Registering…" : "Register for TE-MAT"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
