import type { Metadata } from "next";
import Link from "next/link";
import ShopTag from "@/components/ShopTag";
import TickRule from "@/components/TickRule";
import VideoLightbox from "@/components/VideoLightbox";

export const metadata: Metadata = {
  title: "Speaking",
  description:
    "Saxton-listed keynote speaker. Booked by CBA, NAB, Telstra, Contentsquare, Qualtrics, Forrester, Red Hat Summit, AWS re:Invent, Lloyds and Mobile World Congress.",
};

// Grouped client roster — the same names as before, sorted by the kind of
// event so the sheer breadth is legible at a glance.
const enterprises = [
  "Commonwealth Bank",
  "NAB",
  "Telstra",
  "Contentsquare",
  "Qualtrics",
  "Lloyds Banking Group",
  "Dynatrace",
];

const conferences = [
  "AWS re:Invent",
  "Red Hat Summit",
  "Mobile World Congress",
  "Shoptalk",
  "CX Summit",
  "CX Circle",
];

const analystEvents = ["Forrester Digital Summit", "Gartner"];

// Speaking samples. All verified against YouTube's oembed API; each has a
// maxresdefault thumbnail available, which the collage uses.
// NOTE: the old Dynatrace "Reinvention" IPO film (IzgmwbpHxWQ) referenced by
// the previous WordPress site is now unavailable, so it is deliberately omitted.

// The showreel leads the page — it is the shortest, fastest answer to the only
// question a booker has before anything else: what is he like on stage?
const showreel = {
  id: "lBMUyDymaIY",
  title: "Dave Anderson — speaker reel",
};

const talks = [
  {
    id: "huWsHT-AX5s",
    note: "CX Circle · Keynote",
    title: "Succeeding at digital experience is a team sport",
    body:
      "Twenty minutes on why digital experience only works when the whole organisation owns it. Guitar and Socceroos jersey included.",
  },
  {
    id: "8kZDfD7msuQ",
    note: "CX Circle Melbourne · 2025",
    title: "Analytics on autopilot: the AI revolution",
    body: "On stage with Monisha Voonna.",
  },
  {
    id: "bY6NPHZjoi4",
    note: "CX Circle · Sydney",
    title: "Customer experience in an AI-first world",
    body: "Full session.",
  },
];

// The three keynotes currently on offer. Each is rewritten for the room, so
// the takeaways are the fixed part and the examples are not.
const keynotes = [
  {
    audience: "For CMOs and marketing leaders",
    format: "Flagship · 30–45 min",
    fits: "UNBOUND · MAICON · Drive · Mumbrella360",
    title: "The Marketing Team That Ships Code",
    hook:
      "Five marketers, production access, one hundred and eight pull requests merged to production. Almost nobody in marketing can say that.",
    body:
      "Plenty of people talk about AI in marketing. Very few marketing organisations write and merge their own code. This is what happened when mine did — but the part worth stealing is underneath it. We did not build a content pipeline, we built an evidence layer: thirteen systems of record wired into the working session, so nothing gets made until the real numbers have been fetched and frozen. Every output format is a renderer hanging off that. Same spine, whether what comes out is a landing page, a press release, a competitor audit or a narrated ninety-second video.",
    takeaways: [
      "Why the source of truth is the product, and the artefact is close to free",
      "What changes when the person with the idea can also publish it",
      "How one grounded dataset renders as text, web, video and audio",
      "Where the bottleneck moves once production stops being the constraint",
    ],
  },
  {
    audience: "For engineering and dev-adjacent rooms",
    format: "Technical · 20–30 min, with a live demo",
    fits: "Code with Claude · AI Tinkerers · dev-adjacent tracks",
    title: "Non-Engineers in the Repo",
    hook:
      "What happens when the people writing the copy also open the pull request.",
    body:
      "A working session rather than a slide deck. I run one grounding pass against the live systems, freeze the dataset, then fork it into two unrelated outputs in front of the room — a demand page with attribution wired in, and a scene from the video pipeline rendering off the identical numbers. Then the permission model, the review gates, and a deliberate attempt to publish something unsourced so you can watch it get blocked.",
    takeaways: [
      "Ground, freeze, then render — and why skipping the freeze causes drift",
      "The permission model that makes non-engineer commits safe",
      "Video as a build artefact: versionable, regenerable, diffable",
      "Why faster production made verification the scarce resource",
    ],
  },
  {
    audience: "For boards, exec teams and risk-aware rooms",
    format: "Board / exec · 20 min",
    fits: "Forrester · CMO Alliance · ADMA · enterprise internals",
    title: "Does the Claim Survive an Audit?",
    hook:
      "Every published number needs a source, a date and a named human approver. Most do not have one.",
    body:
      "Why governance — not model choice — is what separates AI theatre from AI output. Drawn from getting this wrong first: a launch where our own number appeared at three different values across three of our own surfaces, and the gate that now prevents it. The fix was architectural rather than editorial. An agent wired to the system of record cannot invent a figure, because it has to go and fetch one.",
    takeaways: [
      "Why a single source of truth beats any amount of reviewing",
      "The fact register, and why it costs nothing until you need it",
      "Freezing the claim set before anything gets built against it",
      "How to tell a governed AI programme from a demo, in one question",
    ],
  },
  {
    audience: "For opening keynotes, summits and all-hands",
    format: "Opening keynote · 30–45 min",
    fits: "Summits, all-hands and main-stage openers",
    title: "Tech Seeking Human",
    hook:
      "Forty-one conversations with the people building AI — and the thing they all quietly worry about.",
    body:
      "The state of AI with the hype taken out, drawn from interviews with Max Tegmark, Hannah Fry, Adam Cheyer and Marc Randolph on my podcast. Where the technology honestly is, where it is going, and why the human parts of work get more valuable rather than less.",
    takeaways: [
      "What the people closest to AI actually believe about the next five years",
      "The difference between automation that compounds and automation that decays",
      "Why the future-of-work question is really a what-stays-human question",
    ],
  },
];

// Three faces lifted from the podcast roster. On a speaking page these are not
// a podcast plug — they are the fastest available proof that the person on
// stage can hold a conversation with anyone in the room. Images are the same
// files /podcasts uses.
const interviewees = [
  {
    name: "Magic Johnson",
    role: "No intro needed",
    image:
      "/media/cropped-cropped-cropped-cropped-aaa052f0-b98c-452e-b59a--3af68281.jpg",
  },
  {
    name: "Marc Randolph",
    role: "Netflix co-founder",
    image:
      "/media/cropped-cropped-cropped-cropped-cropped-cropped-image-e1-16c1169e.jpg",
  },
  {
    name: "Hannah Fry",
    role: "BBC, Genius",
    image: "/media/cropped-hannah-fry-1b6566fe.jpeg",
  },
  {
    name: "Max Tegmark",
    role: "Future of Life, Life 3.0",
    image: "/media/maxtegmark-1ef7aecf.jpg",
  },
];

const stories = [
  {
    year: "Las Vegas · 2020",
    title: "Dynatrace Perform",
    body: "Grew Perform from a 500-person event into a 4,000+ attendee global conference — then pivoted to virtual during COVID, drawing 30,000+ attendees. Opened the 2020 mainstage with an original rap performance to set up the customer keynotes that followed.",
  },
  {
    year: "London · Ongoing",
    title: "Forrester Digital Summit",
    body: "Keynote on how AI is remaking the marketing-and-technology stack — delivered to CMOs and CIOs across EMEA.",
  },
  {
    year: "Sydney · 2015",
    title: "LinkedIn Sales Summit — “Markesales”",
    body: "The case for collapsing marketing and sales into one discipline, delivered to the top LinkedIn sales leaders across APAC. Awarded Best Presentation of the Summit.",
  },
  {
    year: "NYSE · 2019",
    title: "Dynatrace IPO roadshow",
    body: "Lead writer of the Dynatrace S-1 narrative, investor deck and IPO roadshow story — the on-stage story that took the company public.",
  },
];

export default function SpeakingPage() {
  return (
    <>
      {/* Hero — a booker's first question is whether this person can hold a
          stage, and a full room answers it before they decide whether to click
          play. This frame works where the closer stage shots do not: the screen
          is small and distant, so nothing competes with the headline. */}
      <section className="relative bg-ink text-kraft overflow-hidden">
        <div aria-hidden className="absolute inset-0">
          <img
            src="/media/stage-perform-room.jpg"
            alt=""
            /* Anchored below centre so the visible band is seated audience and
               stage rather than ceiling rig. */
            className="w-full h-full object-cover object-[center_62%]"
          />
          {/* Horizontal scrim holds the headline; vertical settles the image
              into the section edges. */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/60" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-14 pb-16 md:pt-16 md:pb-20">
          <div className="max-w-3xl">
            <p className="eyebrow text-brass-soft mb-5">Speaking · Keynotes</p>
            <h1 className="font-serif text-5xl md:text-6xl font-light leading-[1.05] tracking-tight text-kraft">
              Mainstage keynotes on{" "}
              <span className="italic text-brass-soft">
                technology, marketing and AI
              </span>
              .
            </h1>
          </div>

          {/* Showreel, front and centre */}
          <div className="mt-10 md:mt-12">
            <div className="aspect-video overflow-hidden rounded-md border border-brass/40 bg-black shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${showreel.id}?rel=0`}
                title={showreel.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-kraft/60">
              Speaker reel · 81 seconds
            </p>
          </div>

          <div className="mt-10 flex flex-col md:flex-row md:items-center gap-8 md:gap-10">
            <div className="flex items-center gap-4 shrink-0">
              <img
                src="/Dave.jpeg"
                alt="Dave Anderson"
                width={800}
                height={800}
                loading="lazy"
                className="w-14 h-14 rounded-full object-cover border border-brass/40"
              />
              <div>
                <p className="font-serif text-lg text-kraft leading-tight">
                  Dave Anderson
                </p>
                <p className="text-kraft/60 text-sm leading-tight mt-0.5">
                  CMO at PointFive · Saxton-listed speaker
                </p>
              </div>
            </div>
            <p className="text-kraft/75 leading-relaxed max-w-xl">
              For twenty years I&rsquo;ve been the marketer explaining
              technology to non-technical audiences &mdash; and the technologist
              explaining marketing to boards. On stage that shows up as clear,
              funny, story-first keynotes that leave a room with something they
              can use on Monday.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-brass text-ink hover:bg-brass-soft transition-colors font-medium px-6 py-3 rounded-full text-sm"
            >
              Enquire about a keynote
              <span aria-hidden>→</span>
            </Link>
            <a
              href="mailto:daveando@gmail.com"
              className="inline-flex items-center gap-2 border border-kraft/30 hover:border-brass-soft hover:text-brass-soft text-kraft/80 transition-colors font-medium px-6 py-3 rounded-full text-sm"
            >
              daveando@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* Keynote topics */}
      <section className="border-b border-rule">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-20">
          <p className="eyebrow mb-3">The talks</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light max-w-2xl leading-tight">
            Four keynotes I&rsquo;m booked for right now.
          </h2>
          <p className="mt-5 text-ink-soft leading-relaxed max-w-2xl">
            Each one gets rewritten for the room &mdash; your industry, your
            numbers, your people on stage. If none of these is quite the talk
            you need, say what the room needs to hear and I&rsquo;ll build it.
          </p>
          <TickRule className="mt-10 mb-10 opacity-50" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {keynotes.map((k, i) => (
              <article
                key={k.title}
                className="border border-rule bg-kraft-soft rounded-md p-7 md:p-8 flex flex-col"
              >
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <p className="font-mono text-xs tracking-widest text-brass-dark">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="font-mono text-[0.65rem] uppercase tracking-widest text-ink-muted">
                    {k.format}
                  </p>
                </div>
                <h3 className="font-serif text-2xl md:text-[1.7rem] font-light mt-4 leading-tight text-ink">
                  {k.title}
                </h3>
                <p className="mt-4 font-serif text-lg italic leading-snug text-brass-dark">
                  {k.hook}
                </p>
                <p className="mt-4 text-ink-soft leading-relaxed text-[0.95rem]">
                  {k.body}
                </p>

                <p className="eyebrow eyebrow-verdigris mt-7 mb-3">
                  A room leaves with
                </p>
                <ul className="space-y-2.5 flex-1">
                  {k.takeaways.map((t) => (
                    <li
                      key={t}
                      className="text-ink-soft text-[0.95rem] leading-snug pl-4 relative"
                    >
                      <span
                        aria-hidden
                        className="absolute left-0 top-[0.55em] w-1.5 h-1.5 rounded-full bg-brass"
                      />
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-rule-soft">
                  <p className="font-mono text-[0.65rem] uppercase tracking-widest text-ink-muted">
                    {k.audience}
                  </p>
                  <p className="mt-2 text-[0.8rem] leading-snug text-ink-muted">
                    <span className="text-brass-dark">Fits:</span> {k.fits}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Watch */}
      <section className="border-b border-rule">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-20">
          <p className="eyebrow mb-3">Watch</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light max-w-2xl leading-tight">
            Full talks, if you want more than the reel.
          </h2>
          <TickRule className="mt-8 mb-10 opacity-50" />

          {/* Collage */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {talks.map((t) => (
              <VideoLightbox key={t.id} videoId={t.id} title={t.title}>
                <div className="aspect-video overflow-hidden rounded-md border border-rule bg-ink relative">
                  <img
                    src={`https://img.youtube.com/vi/${t.id}/maxresdefault.jpg`}
                    alt={t.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-brass text-ink flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
                        <path d="M2 1l11 6-11 6z" />
                      </svg>
                    </span>
                  </span>
                </div>
                <p className="eyebrow eyebrow-verdigris mt-4">{t.note}</p>
                <h3 className="font-serif text-lg font-medium mt-1 leading-snug text-ink group-hover:text-brass transition-colors">
                  {t.title}
                </h3>
                <p className="mt-1 text-ink-soft text-sm leading-relaxed">
                  {t.body}
                </p>
              </VideoLightbox>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip — the numbers sit next to a picture of the person, so the
          credential and the human land together rather than as abstract figures. */}
      <section className="border-b border-rule bg-ink text-kraft">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden rounded-md border border-brass/25 bg-black">
                <img
                  src="/media/stage-cxcircle-mindy.jpg"
                  alt="Dave Anderson on stage at CX Circle, presenting an AI sales agent demo"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-widest text-kraft/50">
                CX Circle by Contentsquare
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-8 md:gap-6">
              {[
                { big: "3 continents", small: "APAC · North America · EMEA" },
                { big: "4,000+", small: "at Dynatrace Perform, Las Vegas" },
                { big: "30,000+", small: "virtual audience, Perform 2020" },
                { big: "Saxton", small: "listed speaker, Australia & NZ" },
              ].map((s) => (
                <div key={s.big} className="text-left">
                  <p className="font-serif text-4xl md:text-5xl font-light text-kraft leading-none">
                    {s.big}
                  </p>
                  <p className="mt-2 text-sm text-kraft/70 font-mono uppercase tracking-widest leading-snug">
                    {s.small}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote band — kept as flat ink for the same reason as the hero: a
          bright slide behind display type competes with it rather than
          supporting it. */}
      <section className="border-b border-rule bg-ink">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-20">
          <p className="font-serif text-2xl md:text-4xl font-light leading-snug text-kraft max-w-3xl text-balance">
            The measure of a keynote is not the applause. It&rsquo;s how much of
            it the room takes a photograph of.
          </p>
        </div>
      </section>

      {/* Interview roster — an on-stage interview or fireside is a different
          booking to a keynote, and this is the evidence for it. */}
      <section className="border-b border-rule">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">Also available to host</p>
              <h2 className="font-serif text-3xl md:text-4xl font-light max-w-2xl leading-tight">
                I interview people like this for a living.
              </h2>
              <p className="mt-5 text-ink-soft leading-relaxed max-w-2xl">
                Forty-one long-form episodes of{" "}
                <Link
                  href="/podcasts"
                  className="text-brass-dark hover:text-brass underline underline-offset-2"
                >
                  Tech Seeking Human
                </Link>
                . If your event needs a mainstage interview, a fireside or a
                panel chair rather than a keynote, that is the same job and
                I&rsquo;m happy to do it.
              </p>
            </div>
          </div>
          <TickRule className="mt-10 mb-10 opacity-50" />
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {interviewees.map((g) => (
              <li key={g.name}>
                <div className="aspect-square overflow-hidden rounded-md border border-rule bg-kraft-alt">
                  <img
                    src={g.image}
                    alt={g.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-serif text-base mt-3 text-ink">{g.name}</p>
                <p className="text-ink-muted text-xs mt-0.5 leading-snug">
                  {g.role}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How to book */}
      <section className="border-b border-rule bg-kraft-soft">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-14 md:py-16">
          <p className="eyebrow mb-4">How to book</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light max-w-2xl leading-tight text-ink">
            Two routes, depending on where the event is.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
            <div className="border border-rule bg-kraft rounded-md p-8 flex flex-col">
              <ShopTag>Worldwide</ShopTag>
              <h3 className="font-serif text-2xl font-light mt-5 leading-tight text-ink">
                Email me directly
              </h3>
              <p className="mt-4 text-ink-soft leading-relaxed flex-1">
                For events anywhere outside Australia and New Zealand &mdash;
                and for brief calls, availability questions or anything
                exploratory &mdash; email is the fastest route.
              </p>
              <a
                href="mailto:daveando@gmail.com"
                className="mt-7 inline-flex items-center gap-2 bg-ink text-kraft hover:bg-brass hover:text-ink transition-colors font-medium px-5 py-3 rounded-full text-sm self-start"
              >
                daveando@gmail.com
                <span aria-hidden>→</span>
              </a>
            </div>

            <div className="border border-rule bg-kraft rounded-md p-8 flex flex-col">
              <ShopTag>Australia &amp; NZ</ShopTag>
              <h3 className="font-serif text-2xl font-light mt-5 leading-tight text-ink">
                Saxton Speakers Bureau
              </h3>
              <p className="mt-4 text-ink-soft leading-relaxed flex-1">
                I&rsquo;m a listed speaker with Saxton. For events in
                Australia and New Zealand they handle availability, fees,
                contracts, travel and logistics end to end.
              </p>
              <a
                href="https://www.saxton.com.au/speakers/dave-anderson"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 border border-rule hover:border-brass hover:text-brass text-ink-soft transition-colors font-medium px-5 py-3 rounded-full text-sm self-start"
              >
                View my Saxton profile
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Client roster grouped by kind */}
      <section className="border-b border-rule">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-20">
          <p className="eyebrow mb-4">Selected stages</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light max-w-3xl leading-tight">
            Companies and conferences I&rsquo;ve presented to.
          </h2>
          <TickRule className="mt-10 mb-10 opacity-50" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {[
              { heading: "Enterprises", items: enterprises },
              { heading: "Conferences", items: conferences },
              { heading: "Analyst events", items: analystEvents },
            ].map((group) => (
              <div key={group.heading}>
                <p className="font-mono text-xs tracking-widest uppercase text-verdigris-dark mb-5">
                  {group.heading}
                </p>
                <ul className="space-y-3">
                  {group.items.map((c) => (
                    <li
                      key={c}
                      className="font-serif text-2xl md:text-[1.65rem] leading-tight text-ink"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="border-b border-rule bg-kraft-soft">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-20">
          <p className="eyebrow mb-4">From the road</p>
          <h2 className="font-serif text-3xl md:text-4xl font-light max-w-2xl leading-tight">
            A handful of keynotes I&rsquo;m still proud of.
          </h2>

          {/* The guitar sits here rather than up top: it is personality, and it
              reads as range only once the operator credentials have landed. */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-10 items-center">
            <div className="md:col-span-5">
              <div className="aspect-[4/3] overflow-hidden rounded-md border border-rule bg-ink">
                <img
                  src="/media/stage-cxcircle-guitar.jpg"
                  alt="Dave Anderson closing a CX Circle keynote with a guitar, in a Socceroos jersey"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7">
              <p className="font-serif text-2xl md:text-3xl font-light leading-snug text-ink text-balance">
                Some rooms get the rap. Some get the guitar.
              </p>
              <p className="mt-4 text-ink-soft leading-relaxed max-w-xl">
                Twenty years of opening keynotes has taught me that the first
                ninety seconds decide whether a room is with you. Occasionally
                that means an instrument. Mostly it means knowing exactly what
                the audience came for and getting there faster than they
                expected.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            {stories.map((s) => (
              <div
                key={s.title}
                className="border border-rule bg-kraft rounded-md p-7 flex flex-col"
              >
                <p className="font-mono text-xs tracking-widest uppercase text-verdigris-dark">
                  {s.year}
                </p>
                <h3 className="font-serif text-xl font-medium mt-2 leading-tight">
                  {s.title}
                </h3>
                <p className="mt-4 text-ink-soft leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* See it in the media */}
      <section>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-16 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="eyebrow mb-3">See more</p>
            <h2 className="font-serif text-3xl md:text-4xl font-light max-w-2xl leading-tight">
              Broadcast, press and podcast appearances &mdash; the
              off-stage story.
            </h2>
          </div>
          <Link
            href="/media"
            className="inline-flex items-center gap-2 border border-rule hover:border-brass hover:text-brass text-ink-soft transition-colors font-medium px-6 py-3 rounded-full text-sm shrink-0"
          >
            View the Media page →
          </Link>
        </div>
      </section>
    </>
  );
}
