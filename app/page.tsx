import Link from "next/link";
import {
  BellIcon,
  BookIcon,
  FlameIcon,
  ImageIcon,
  MusicIcon,
  PlayIcon,
  RosaryIcon,
} from "@/components/Icons";
import {
  featuredArt,
  featuredSong,
  gospelOfTheDay,
  sections,
} from "@/lib/sample-data";

const icons = {
  book: BookIcon,
  rosary: RosaryIcon,
  flame: FlameIcon,
  music: MusicIcon,
  image: ImageIcon,
};

function Logo() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" role="img" aria-label="CatAfrica logo">
      <circle cx="20" cy="20" r="20" fill="#14513A" />
      <rect x="17.5" y="8" width="5" height="24" rx="1" fill="#E0B04A" />
      <rect x="10" y="15" width="20" height="5" rx="1" fill="#E0B04A" />
    </svg>
  );
}

export default function HomePage() {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Africa/Lagos",
  });

  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between px-5 pt-4 pb-2">
        <div className="flex items-center gap-2.5">
          <Logo />
          <span className="font-display text-2xl font-bold tracking-tight">CatAfrica</span>
        </div>
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#CBD3C9] bg-white"
        >
          <BellIcon size={22} />
        </button>
      </header>

      <div className="flex items-center justify-between px-5 pt-1">
        <span className="text-[13px] text-muted">{today}</span>
        <span className="flex items-center gap-1.5 rounded-full border border-[#CBD3C9] bg-white px-2.5 py-1 text-xs font-medium">
          <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-forest bg-white" />
          {gospelOfTheDay.liturgicalDay}
        </span>
      </div>

      <div className="flex flex-col gap-4 px-5 pt-4">
        {/* Gospel of the day */}
        <section className="relative flex flex-col gap-2.5 overflow-hidden rounded-[20px] bg-forest p-5">
          <svg
            width="150"
            height="150"
            viewBox="0 0 150 150"
            className="absolute -right-8 -top-8"
            aria-hidden
          >
            <g fill="none" stroke="#E0B04A" strokeWidth="2" opacity="0.35">
              <path d="M75 5 L145 75 L75 145 L5 75 Z" />
              <path d="M75 30 L120 75 L75 120 L30 75 Z" />
              <path d="M75 55 L95 75 L75 95 L55 75 Z" />
            </g>
          </svg>
          <span className="relative text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F0D590]">
            Gospel of the day
          </span>
          <p className="relative font-display text-[23px] font-medium leading-tight text-white">
            {gospelOfTheDay.quote}
          </p>
          <span className="relative text-[13px] text-[#E4EBE3]">{gospelOfTheDay.reference}</span>
          <Link
            href="/mass"
            className="relative inline-flex min-h-11 items-center text-sm font-semibold text-white underline underline-offset-4"
          >
            Read the reflection
          </Link>
        </section>

        {/* Daily Mass */}
        <section className="flex flex-col gap-3 rounded-[20px] border border-line bg-white p-4">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-display text-xl font-bold">Daily Mass</h2>
            <p className="text-[13px] text-muted">
              Readings, Psalm, Gospel and audio or video Mass
            </p>
          </div>
          <div className="flex gap-2.5">
            <Link
              href="/mass"
              className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gold text-[15px] font-semibold"
            >
              <PlayIcon size={18} />
              Watch Mass
            </Link>
            <Link
              href="/mass"
              className="flex min-h-11 flex-1 items-center justify-center rounded-xl border-[1.5px] border-forest text-[15px] font-semibold text-forest"
            >
              Today&apos;s readings
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Order of the Mass", "Liturgical calendar"].map((label) => (
              <Link
                key={label}
                href="/mass"
                className="inline-flex min-h-11 items-center rounded-full bg-mist px-3.5 text-[13px] font-medium"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>

        {/* Five sections */}
        <nav aria-label="Sections" className="grid grid-cols-5 gap-2">
          {sections.map(({ href, label, icon }) => {
            const Icon = icons[icon];
            return (
              <Link key={label} href={href} className="flex flex-col items-center gap-1.5">
                <span className="flex h-[58px] w-[58px] items-center justify-center rounded-[18px] border border-line bg-white text-forest">
                  <Icon size={28} />
                </span>
                <span className="text-xs font-medium">{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Featured Afro-song */}
        <section className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-lg font-bold">Featured Afro-song</h2>
            <Link href="/media" className="inline-flex min-h-11 items-center text-[13px] font-medium text-forest">
              All media
            </Link>
          </div>
          <div className="flex items-center gap-3 rounded-[20px] border border-line bg-white p-3">
            <svg width="64" height="64" viewBox="0 0 64 64" className="flex-none rounded-[14px]" aria-hidden>
              <rect width="64" height="64" fill="#14513A" />
              <path d="M0 64 L32 32 L64 64 Z" fill="#E0B04A" />
              <path d="M0 0 L32 32 L64 0 Z" fill="#A8451F" />
              <circle cx="32" cy="32" r="6" fill="#F1F3EE" />
            </svg>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[15px] font-semibold">{featuredSong.title}</span>
              <span className="text-[13px] text-muted">{featuredSong.subtitle}</span>
            </div>
            <button
              type="button"
              aria-label={`Play ${featuredSong.title}`}
              className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-gold"
            >
              <PlayIcon size={22} />
            </button>
          </div>
        </section>

        {/* Featured art */}
        <section className="flex flex-col gap-2">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-lg font-bold">African sacred art</h2>
            <Link href="/art" className="inline-flex min-h-11 items-center text-[13px] font-medium text-forest">
              Gallery
            </Link>
          </div>
          <div className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-white">
            <svg viewBox="0 0 350 130" width="100%" className="block max-w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <rect width="350" height="130" fill="#14201A" />
              <path d="M0 130 L35 60 L70 130 Z" fill="#A8451F" />
              <path d="M70 130 L105 60 L140 130 Z" fill="#E0B04A" />
              <path d="M140 130 L175 60 L210 130 Z" fill="#14513A" />
              <path d="M210 130 L245 60 L280 130 Z" fill="#A8451F" />
              <path d="M280 130 L315 60 L350 130 Z" fill="#E0B04A" />
              <path d="M35 0 L70 70 L0 70 Z" fill="#E0B04A" />
              <path d="M105 0 L140 70 L70 70 Z" fill="#14513A" />
              <path d="M175 0 L210 70 L140 70 Z" fill="#A8451F" />
              <path d="M245 0 L280 70 L210 70 Z" fill="#E0B04A" />
              <path d="M315 0 L350 70 L280 70 Z" fill="#14513A" />
            </svg>
            <div className="flex flex-col gap-0.5 px-4 pt-3 pb-3.5">
              <span className="text-[15px] font-semibold">{featuredArt.title}</span>
              <span className="text-[13px] text-muted">{featuredArt.subtitle}</span>
            </div>
          </div>
        </section>

        {/* Daily prayer reminder */}
        <section className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-2.5">
          <BellIcon size={24} className="flex-none text-forest" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm font-semibold">Daily prayer reminder</span>
            <span className="text-[13px] text-muted">Angelus · 12:00</span>
          </div>
          <span className="text-xs text-muted">Coming soon</span>
        </section>
      </div>
    </div>
  );
}
