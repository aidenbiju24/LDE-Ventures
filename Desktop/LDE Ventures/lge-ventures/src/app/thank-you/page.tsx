import Link from "next/link";

export const metadata = {
  title: "Thank You",
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-deep-black text-warm-white p-8">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl mb-6">Thanks — we got your message</h1>
        <p className="mb-6 text-warm-white/70">Someone from LGE Ventures will get back to you shortly.</p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/" className="btn btn-primary">Return Home</Link>
          <Link href="/contact" className="btn btn-outline">Send Another</Link>
        </div>
      </div>
    </main>
  );
}
