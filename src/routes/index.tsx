import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Feather,
  HandHeart,
  Headphones,
  Heart,
  House,
  Library,
  Lock,
  Mail,
  MailCheck,
  Menu,
  Newspaper,
  Play,
  Send,
  ShoppingBag,
  Shuffle,
  Smile,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MountainWings — Prepare to Fly | Free Daily Inspiration" },
      {
        name: "description",
        content:
          "MountainWings is a FREE daily e-mail that makes you laugh, think and feel good — plus the 60-second Power Minute.",
      },
      { property: "og:title", content: "MountainWings — Prepare to Fly" },
      {
        property: "og:description",
        content:
          "Let MountainWings help lift you over the mountains of life. Free daily e-mail + Power Minute.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// One repeating mountain silhouette; drawn twice side by side so the loop is seamless.
function Range({
  d,
  className,
  speed,
}: {
  d: string;
  className: string;
  speed: string;
}) {
  return (
    // -bottom-0.5 overlaps the section edge so no sub-pixel seam shows under the hero.
    <div
      className={`absolute inset-x-0 -bottom-0.5 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 2400 200"
        preserveAspectRatio="none"
        className={`h-full w-[200%] ${speed}`}
      >
        <path d={d} />
        <path d={d} transform="translate(1200 0)" />
      </svg>
    </div>
  );
}

function HeroScene() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="absolute -top-24 right-[-10%] h-[28rem] w-[28rem] animate-glow rounded-full bg-dawn/30 blur-3xl" />
      {[
        ["top-[12%]", "0s", "w-40"],
        ["top-[28%]", "-30s", "w-64"],
        ["top-[6%]", "-52s", "w-52"],
      ].map(([t, d, w], i) => (
        <div
          key={i}
          className={`absolute left-0 ${t} ${w} h-10 animate-cloud rounded-full bg-primary-foreground/10 blur-md`}
          style={{ animationDelay: d }}
        />
      ))}
      <div className="absolute left-0 top-[18%] animate-fly">
        <svg
          viewBox="0 0 40 16"
          className="h-5 w-12 animate-flap fill-primary-foreground/70"
        >
          <path d="M0 8 Q10 0 20 8 Q30 0 40 8 Q30 4 20 11 Q10 4 0 8Z" />
        </svg>
      </div>
      <Range
        speed="animate-range-far"
        className="h-[45%] fill-sky-mid/50"
        d="M0 200 L0 120 L90 70 L170 110 L260 40 L360 100 L450 60 L560 120 L660 30 L760 95 L860 55 L960 110 L1080 50 L1200 120 L1200 200Z"
      />
      <Range
        speed="animate-range-mid"
        className="h-[32%] fill-sky-deep/60"
        d="M0 200 L0 140 L120 80 L220 130 L330 70 L470 150 L590 90 L720 140 L850 60 L980 130 L1100 95 L1200 140 L1200 200Z"
      />
      <Range
        speed="animate-range-near"
        className="h-[18%] fill-background"
        d="M0 200 L0 150 L150 110 L300 150 L450 100 L620 145 L780 105 L940 150 L1080 115 L1200 150 L1200 200Z"
      />
    </div>
  );
}

// Destinations on the current MountainWings site. Pages on mountainwings.com open in the
// same tab; other sites and audio open in a new one (see linkProps).
const MW = "https://mountainwings.com";
const href = {
  pmPage: `${MW}/powerminute.html`,
  pmToday: "https://www.powerminute.com/p/today.mp3",
  pmPast:
    "https://www.mountainwings.com/cgi-bin/pm/search.cgi?action=search&tbl=powerminute&query=%27%27&order_by=-AirDate",
  mwToday: "https://www.mountainwings.com/past/today.htm",
  mwRandom: "https://www.mountainwings.com/cgi-bin/GuidedMW.pl",
  pastIssues: `${MW}/past_issues.html`,
  prayer: `${MW}/prayer_request.html`,
  invite: "https://www.ztaf.com/mwinvite.html",
  sendIssue: "https://www.ztaf.com/mw.htm",
  store: `${MW}/store.html`,
  donate: `${MW}/donations.html`,
  unsubscribe: `${MW}/remove.html`,
  airJesus: "http://www.airjesus.com",
  shortcut: `${MW}/shortcut.html`,
  rateIssue: `${MW}/rate_issue.html`,
  submit: `${MW}/submit.html`,
  faq: `${MW}/faq-s.html`,
  missingIssues: `${MW}/faq-s.html#stopped-receiving`,
  testimonials: `${MW}/testimonials.html`,
  linkToUs: `${MW}/link_to_us.html`,
  downloads: `${MW}/downloads.html`,
  contact: `${MW}/contact_us.html`,
  privacy: `${MW}/privacy.html`,
  coachBronner: "https://www.coachbronner.com",
  movies: "https://www.cryofthespirit.com",
};

function linkProps(url: string) {
  const sameSite = url.startsWith("/") || url.startsWith(MW);
  return sameSite
    ? { href: url }
    : { href: url, target: "_blank", rel: "noopener noreferrer" };
}

// The live Mailchimp audience the current site subscribes people to.
const MAILCHIMP_ACTION =
  "https://mountainwings.us7.list-manage.com/subscribe/post?u=56cdd86c581eb86e6f41d9540&id=fc56b09592";
const LISTS = [
  {
    id: "mw",
    field: "group[4117][1]",
    value: "1",
    title: "MountainWings",
    sub: "Daily e-mail",
  },
  {
    id: "pm",
    field: "group[4117][2]",
    value: "2",
    title: "Power Minute",
    sub: "60 sec audio",
  },
];

const schema = z.object({
  email: z.string().trim().email("Please enter a valid email").max(255),
  lists: z.array(z.string()).min(1, "Pick at least one list"),
});

function scrollToJoin() {
  document
    .getElementById("join")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
  // preventScroll keeps the smooth scroll; focusing opens the keyboard on phones.
  document.getElementById("join-email")?.focus({ preventScroll: true });
}

function SubscribeForm() {
  const [lists, setLists] = useState<string[]>(["mw"]);
  const [error, setError] = useState<string | null>(null);
  const [details, setDetails] = useState(false);
  const [done, setDone] = useState(false);
  const toggle = (v: string) =>
    setLists((l) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]));

  function submit(e: FormEvent<HTMLFormElement>) {
    const f = new FormData(e.currentTarget);
    const r = schema.safeParse({ email: f.get("EMAIL") ?? "", lists });
    if (!r.success) {
      e.preventDefault();
      setError(r.error.issues[0]?.message ?? "Check the form");
      return;
    }
    // Valid: let the browser post to Mailchimp (new tab), then swap in the thank-you card.
    // Deferred so the form is still mounted while the browser submits it.
    setError(null);
    setTimeout(() => setDone(true), 0);
  }

  if (done)
    return (
      <div className="rounded-3xl bg-card p-8 text-center text-card-foreground shadow-float">
        <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-full bg-dawn text-sky-deep">
          <MailCheck className="h-7 w-7" strokeWidth={1.75} />
        </div>
        <h3 className="font-display text-2xl font-bold">
          You're almost ready to fly!
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Check your inbox and click the confirmation link to start receiving
          MountainWings.
        </p>
      </div>
    );

  const field =
    "w-full rounded-2xl border border-input bg-background px-4 py-3.5 text-base outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/40";
  return (
    <form
      id="join"
      action={MAILCHIMP_ACTION}
      method="post"
      target="_blank"
      onSubmit={submit}
      className="scroll-mt-24 rounded-3xl bg-card p-5 text-card-foreground shadow-float sm:p-7"
      noValidate
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-display text-xl font-bold leading-tight">
          Subscribe — it's free
        </h3>
        <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
          90% stay
        </span>
      </div>
      <label
        htmlFor="join-email"
        className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
      >
        Email address *
      </label>
      <input
        id="join-email"
        name="EMAIL"
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        placeholder="you@email.com"
        className={field}
      />

      <p className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Send me
      </p>
      <div className="grid grid-cols-2 gap-2">
        {LISTS.map((l) => {
          const on = lists.includes(l.id);
          return (
            <button
              type="button"
              key={l.id}
              onClick={() => toggle(l.id)}
              aria-pressed={on}
              className={`rounded-2xl border-2 p-3 text-left transition ${on ? "border-primary bg-secondary" : "border-border bg-background"}`}
            >
              <span className="flex items-center gap-1 text-sm font-bold">
                {on && <Check className="h-4 w-4 shrink-0" strokeWidth={3} />}
                {l.title}
              </span>
              <span className="text-xs text-muted-foreground">{l.sub}</span>
            </button>
          );
        })}
      </div>
      {LISTS.filter((l) => lists.includes(l.id)).map((l) => (
        <input key={l.id} type="hidden" name={l.field} value={l.value} />
      ))}

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 text-base font-bold text-primary-foreground transition active:scale-[0.98]"
      >
        Join &amp; Fly <ArrowRight className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => setDetails((d) => !d)}
        aria-expanded={details}
        aria-controls="join-details"
        className="mx-auto mt-3 flex items-center gap-1 py-1 text-sm font-semibold text-primary"
      >
        Add your details (optional)
        <ChevronDown
          className={`h-4 w-4 transition-transform ${details ? "rotate-180" : ""}`}
        />
      </button>
      {/* Kept mounted when collapsed so anything typed is still submitted. */}
      <div id="join-details" hidden={!details} className="mt-2">
        <div className="grid grid-cols-2 gap-3">
          <input
            name="FNAME"
            aria-label="First name"
            placeholder="First name"
            autoComplete="given-name"
            className={field}
          />
          <input
            name="LNAME"
            aria-label="Last name"
            placeholder="Last name"
            autoComplete="family-name"
            className={field}
          />
          <input
            name="MMERGE10"
            aria-label="Zip code (U.S. only)"
            placeholder="Zip (U.S. only)"
            inputMode="numeric"
            autoComplete="postal-code"
            className={field}
          />
          <input
            name="MMERGE11"
            aria-label="Country"
            placeholder="Country"
            autoComplete="country-name"
            className={field}
          />
        </div>
        <select
          name="MMERGE12"
          aria-label="How did you find MountainWings?"
          defaultValue=""
          className={`${field} mt-3`}
        >
          <option value="">How did you find MountainWings?</option>
          <option>Referred by friend or got forwarded Email</option>
          <option>Surfing Net</option>
          <option>TV/Radio</option>
          <option>TheOnLineWord.com</option>
          <option>Other</option>
        </select>
      </div>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Your e-mail address will always remain private ·{" "}
        <a {...linkProps(href.privacy)} className="underline">
          Privacy policy
        </a>
      </p>
    </form>
  );
}

const quick: [LucideIcon, string, string][] = [
  [Play, "Today's PM", href.pmToday],
  [BookOpen, "Today's MW", href.mwToday],
  [Shuffle, "Random MW", href.mwRandom],
  [HandHeart, "Prayer", href.prayer],
  [Library, "Past Issues", href.pastIssues],
  [Send, "Invite", href.invite],
  [ShoppingBag, "Store", href.store],
  [Heart, "Donate", href.donate],
];

const menu: [string, string][] = [
  ["Home / Subscribe", "/"],
  ["UnSubscribe", href.unsubscribe],
  ["Power Minute", href.pmPage],
  ["Donations", href.donate],
  ["Past Issues", href.pastIssues],
  ["Invite-A-Friend", href.invite],
  ["Send Issue", href.sendIssue],
  ["Prayer Request", href.prayer],
  ["AirJesus.com", href.airJesus],
  ["Shortcut", href.shortcut],
  ["Rate Issue", href.rateIssue],
  ["Store", href.store],
  ["Submit Material", href.submit],
  ["Most Asked ?'s", href.faq],
  ["Testimonials", href.testimonials],
  ["Link to Us", href.linkToUs],
  ["Downloads", href.downloads],
  ["Contact Us", href.contact],
];

function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-3xl bg-card p-5 shadow-float ${className}`}>
      {children}
    </div>
  );
}

// True while the subscribe form is on screen, so the tab bar can step aside for it.
function useJoinInView() {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = document.getElementById("join");
    if (!el) {
      setInView(false);
      return;
    }
    const io = new IntersectionObserver(([e]) =>
      setInView(!!e?.isIntersecting),
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return inView;
}

function Index() {
  const [open, setOpen] = useState(false);
  const joinInView = useJoinInView();
  useReveal();
  return (
    <div className="min-h-screen bg-background pb-24 lg:pb-0">
      {/* App bar */}
      <header className="sticky top-0 z-40 bg-sky-deep/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Logo light tagline />
          <nav className="hidden gap-6 text-sm font-semibold text-primary-foreground/80 lg:flex">
            {(
              [
                ["Power Minute", href.pmPage],
                ["Past Issues", href.pastIssues],
                ["Prayer Request", href.prayer],
                ["Store", href.store],
                ["FAQ", href.faq],
                ["Contact", href.contact],
              ] as const
            ).map(([l, u]) => (
              <a key={l} {...linkProps(u)} className="hover:text-dawn">
                {l}
              </a>
            ))}
          </nav>
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 text-primary-foreground lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Hero + form */}
      <section className="relative overflow-hidden bg-sky text-primary-foreground">
        <HeroScene />
        <div className="relative mx-auto grid max-w-6xl gap-6 px-4 pb-24 pt-6 lg:min-h-[88vh] lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:pb-44 lg:pt-16">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-dawn" /> Free · Daily ·
              Uplifting
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-7xl">
              Prepare to <span className="italic text-dawn">fly.</span>
            </h1>
            <p className="mt-3 max-w-md text-base text-primary-foreground/85 lg:text-lg">
              Let MountainWings help lift <b>YOU</b> over the mountains of life
              — a FREE daily e-mail that makes you laugh, think and feel good.
            </p>
            <blockquote className="mt-5 hidden max-w-md border-l-2 border-dawn pl-4 font-display italic text-primary-foreground/90 lg:block">
              “This makes me run to work a few minutes early, just so I can read
              & be inspired before my day begins.”
            </blockquote>
          </div>
          <div className="animate-fade-up [animation-delay:200ms]">
            <SubscribeForm />
          </div>
        </div>
      </section>

      {/* relative z-10: paint above the hero where -mt-6 overlaps it. */}
      <main className="relative z-10 mx-auto -mt-6 max-w-6xl space-y-6 px-4 lg:space-y-10">
        {/* Quick actions */}
        <div className="reveal grid grid-cols-4 gap-3 sm:grid-cols-8 lg:gap-5">
          {quick.map(([Icon, l, u]) => (
            <a
              key={l}
              {...linkProps(u)}
              className="flex flex-col items-center gap-1.5 text-center"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-card text-primary shadow-float transition duration-500 hover:-translate-y-1 active:scale-95 lg:h-16 lg:w-16">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <span className="text-[11px] font-semibold leading-tight">
                {l}
              </span>
            </a>
          ))}
        </div>

        {/* Power Minute player card */}
        <Card className="reveal bg-sky text-primary-foreground lg:p-8">
          <div className="flex items-center gap-4">
            <a
              {...linkProps(href.pmToday)}
              aria-label="Play today's Power Minute"
              className="grid h-16 w-16 shrink-0 animate-drift place-items-center rounded-full bg-dawn text-sky-deep"
            >
              <Play className="ml-1 h-7 w-7 fill-current" />
            </a>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-dawn">
                The Power Minute
              </p>
              <h2 className="font-display text-2xl font-bold">
                60 seconds of POWER
              </h2>
              <p className="text-sm text-primary-foreground/80">
                Hear today's message — or the full message in the archives.
              </p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:flex">
            {(
              [
                ["Today", href.pmToday],
                ["Past", href.pmPast],
                ["Archives", href.pmPage],
              ] as const
            ).map(([t, u]) => (
              <a
                key={t}
                {...linkProps(u)}
                className="rounded-full bg-primary-foreground/10 px-4 py-2.5 text-center text-sm font-semibold sm:py-2"
              >
                {t}
              </a>
            ))}
          </div>
        </Card>

        {/* Testimonial (mobile) + reasons */}
        <div className="reveal grid gap-6 lg:grid-cols-3">
          <Card className="lg:hidden">
            <p className="font-display text-lg italic leading-snug">
              “This makes me run to work a few minutes early, just so I can read
              & be inspired before my day begins.”
            </p>
            <a
              {...linkProps(href.testimonials)}
              className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary"
            >
              More testimonials <ArrowRight className="h-4 w-4" />
            </a>
          </Card>
          {(
            [
              [
                Smile,
                "Laugh, think & feel good",
                "One short, uplifting e-mail every day.",
              ],
              [
                Lock,
                "Always private",
                "Your e-mail address will always remain private.",
              ],
              [Feather, "Try it", "Over 90% stay and get lifted daily."],
            ] as const
          ).map(([Icon, t, d]) => (
            <Card
              key={t}
              className="transition duration-500 hover:-translate-y-1"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-primary">
                <Icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-3 font-display text-xl font-bold">{t}</h3>
              <p className="text-sm text-muted-foreground">{d}</p>
            </Card>
          ))}
        </div>

        {/* Read issues */}
        <Card className="reveal lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Read now
          </p>
          <h2 className="font-display text-2xl font-bold">
            MountainWings Issues
          </h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            {(
              [
                ["Today's MW", "Read today's issue", href.mwToday],
                ["Random MW", "Get lifted by surprise", href.mwRandom],
                ["Past Issues", "Browse the archive", href.pastIssues],
              ] as const
            ).map(([t, d, u]) => (
              <a
                key={t}
                {...linkProps(u)}
                className="flex items-center justify-between rounded-2xl bg-muted p-4 transition active:scale-[0.98]"
              >
                <span>
                  <b className="block">{t}</b>
                  <span className="text-xs text-muted-foreground">{d}</span>
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
              </a>
            ))}
          </div>
        </Card>

        {/* Promos */}
        <div className="reveal grid gap-4 sm:grid-cols-3">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Daily video
            </p>
            <h3 className="font-display text-xl font-bold">CoachBronner.com</h3>
            <p className="text-sm text-muted-foreground">
              A daily 60-second video.
            </p>
            <a
              {...linkProps(href.coachBronner)}
              className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary"
            >
              Visit <ArrowRight className="h-4 w-4" />
            </a>
          </Card>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Movies
            </p>
            <h3 className="font-display text-xl font-bold">
              MountainWings MOVIES
            </h3>
            <p className="text-sm text-muted-foreground">
              Watch on CryofTheSpirit.com.
            </p>
            <a
              {...linkProps(href.movies)}
              className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary"
            >
              Watch <ArrowRight className="h-4 w-4" />
            </a>
          </Card>
          <Card className="bg-dawn">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-deep/70">
              Help
            </p>
            <h3 className="font-display text-xl font-bold text-sky-deep">
              Missing issues?
            </h3>
            <p className="text-sm text-sky-deep/80">
              Make sure you are signed up, then check our FAQ.
            </p>
            <a
              {...linkProps(href.missingIssues)}
              className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-sky-deep"
            >
              Click here <ArrowRight className="h-4 w-4" />
            </a>
          </Card>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          To unsubscribe, click the link at the bottom of each e-mail issue.
        </p>
      </main>

      <footer className="mt-10 bg-sky-deep px-4 py-10 text-primary-foreground">
        <div className="mx-auto max-w-6xl">
          <Logo light />
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-primary-foreground/75 sm:grid-cols-4">
            {(
              [
                ["Home (Subscribe)", "/"],
                ["FAQ's", href.faq],
                ["Past Issues", href.pastIssues],
                ["Submit Material", href.submit],
                ["Prayer Requests", href.prayer],
                ["UnSubscribe", href.unsubscribe],
                ["Link to Us", href.linkToUs],
                ["Contact Us", href.contact],
                ["Privacy Policy", href.privacy],
              ] as const
            ).map(([l, u]) => (
              <a key={l} {...linkProps(u)}>
                {l}
              </a>
            ))}
          </div>
          <p className="mt-8 text-xs text-primary-foreground/50">
            © {new Date().getFullYear()} MountainWings.com
          </p>
        </div>
      </footer>

      {/* Bottom tab bar (mobile). Slides away while the subscribe form is on screen so it
          never covers the Join button. */}
      <nav
        aria-label="Quick navigation"
        aria-hidden={joinInView}
        inert={joinInView}
        className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-3xl bg-sky-deep/95 px-2 py-2 text-primary-foreground shadow-float backdrop-blur-md transition duration-300 lg:hidden ${joinInView ? "pointer-events-none translate-y-[150%] opacity-0" : ""}`}
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        {(
          [
            [House, "Home", "/"],
            [Headphones, "Power Min", href.pmPage],
            [Mail, "Join", "#join"],
            [Newspaper, "Issues", href.pastIssues],
            [HandHeart, "Prayer", href.prayer],
          ] as const
        ).map(([Icon, l, u]) => {
          const join = u === "#join";
          const home = u === "/";
          return (
            <a
              key={l}
              {...(join || home ? { href: u } : linkProps(u))}
              onClick={(e) => {
                if (join) {
                  e.preventDefault();
                  scrollToJoin();
                } else if (home) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className={`flex flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10px] font-semibold ${join ? "bg-dawn text-sky-deep" : ""}`}
            >
              <Icon className="h-5 w-5" strokeWidth={1.75} />
              {l}
            </a>
          );
        })}
      </nav>

      {/* Menu sheet. Always mounted so it can animate out as well as in; inert while closed
          keeps it out of the tab order and away from screen readers. */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-50 transition-[visibility] duration-500 ${open ? "visible" : "invisible"}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-sky-deep/60 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`absolute inset-x-0 bottom-0 max-h-[80vh] overflow-y-auto rounded-t-3xl bg-background p-5 shadow-float transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${open ? "translate-y-0" : "translate-y-full"}`}
        >
          <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-border" />
          <div className="mb-4 flex items-center justify-between">
            <Logo />
            <button
              onClick={() => setOpen(false)}
              className="text-sm font-bold"
            >
              Close
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {menu.map(([m, u], i) => (
              <a
                key={m}
                {...linkProps(u)}
                onClick={() => setOpen(false)}
                // Links rise in one after another on open; on close they all fade together.
                style={{ transitionDelay: open ? `${120 + i * 18}ms` : "0ms" }}
                className={`rounded-2xl bg-card p-3 text-sm font-semibold shadow-float transition duration-300 ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
              >
                {m}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
