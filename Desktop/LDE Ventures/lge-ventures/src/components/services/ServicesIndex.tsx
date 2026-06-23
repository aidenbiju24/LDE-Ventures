import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export default function ServicesIndex() {
  const services = NAV_LINKS.find((l) => l.label === "Services")?.children ?? [];

  return (
    <div className="mx-auto max-w-[1100px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {services.map((s, index) => (
          <Link
            key={s.href}
            href={s.href}
            className="group block rounded-xl p-6 glass-panel hover:shadow-[0_24px_60px_rgba(0,0,0,0.32)] transition-shadow duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-primary-gold/10 flex items-center justify-center text-primary-gold font-mono">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="text-lg font-[family-name:var(--font-display)] text-warm-white mb-1">
                  {s.label}
                </h3>
                <p className="text-warm-white/60">Learn more about {s.label.toLowerCase()}.</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
