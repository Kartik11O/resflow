import { nap, napAddressLine, napCitationText, napDirectories } from "@/lib/nap";
import { radiusCard } from "@/lib/responsive";

export function NapCard({ className = "" }: { className?: string }) {
  return (
    <address
      className={`${radiusCard} not-italic border border-zinc-800 bg-zinc-950 p-6 sm:p-8 ${className}`}
    >
      <p className="text-[10px] uppercase tracking-[0.35em] text-zinc-600">NAP listing</p>
      <p className="font-display mt-3 text-3xl uppercase text-white">{nap.name}</p>
      <dl className="mt-6 space-y-3 text-sm">
        <div>
          <dt className="text-[10px] uppercase tracking-[0.22em] text-zinc-600">Address</dt>
          <dd className="mt-1 text-zinc-300">{napAddressLine()}</dd>
        </div>
        {nap.telephone ? (
          <div>
            <dt className="text-[10px] uppercase tracking-[0.22em] text-zinc-600">Phone</dt>
            <dd className="mt-1">
              <a href={`tel:${nap.telephone.replace(/\s/g, "")}`} className="text-zinc-300 hover:text-white">
                {nap.telephone}
              </a>
            </dd>
          </div>
        ) : null}
        <div>
          <dt className="text-[10px] uppercase tracking-[0.22em] text-zinc-600">Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${nap.email}`} className="text-zinc-300 hover:text-white">
              {nap.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.22em] text-zinc-600">Website</dt>
          <dd className="mt-1">
            <a href={nap.url} className="text-zinc-300 hover:text-white">
              {nap.url.replace(/^https:\/\//, "")}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[10px] uppercase tracking-[0.22em] text-zinc-600">Hours</dt>
          <dd className="mt-1 text-zinc-300">{nap.hoursLabel}</dd>
        </div>
      </dl>
      <p className="mt-5 text-xs leading-relaxed text-zinc-600">
        Service-area studio. No public storefront — use this exact name, city, and email on every
        directory.
      </p>
    </address>
  );
}

export function NapCitationGuide() {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="font-display text-3xl uppercase text-white">Citation copy</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500">
          Paste this block into Google Business Profile and every directory. Do not change spelling,
          city, or email — mismatched NAP splits search trust.
        </p>
        <pre className={`${radiusCard} mt-5 overflow-x-auto border border-zinc-800 bg-zinc-950 p-5 text-sm leading-relaxed text-zinc-300`}>
          {napCitationText()}
        </pre>
      </div>

      <div>
        <h2 className="font-display text-3xl uppercase text-white">Where to list</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {napDirectories.map((item) => (
            <li key={item.name} className={`${radiusCard} border border-zinc-800 bg-zinc-950 p-5`}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-white hover:underline"
              >
                {item.name}
              </a>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">{item.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
