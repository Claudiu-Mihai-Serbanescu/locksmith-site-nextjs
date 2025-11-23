export default function TopBar() {
  const phone = process.env.NEXT_PUBLIC_PHONE!;
  return (
    <div className="w-full bg-[#f2f3f5] text-black text-sm">
      {" "}
      {/* gri deschis curat */}
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span aria-hidden>🔒</span>
          <span className="opacity-90">24/7 Call us Free of Charge</span>
          <a className="underline underline-offset-4 hover:text-[color:var(--brand-gold)]" href={`tel:${phone}`}>
            {phone}
          </a>
        </div>
        <div className="hidden md:flex items-center gap-6 opacity-90">
          <div className="flex items-center gap-2">
            🕒 <span>Fast Response</span>
          </div>
          <div className="flex items-center gap-2">
            🛠️ <span>Lock Replacement</span>
          </div>
        </div>
      </div>
    </div>
  );
}
