import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import VideoLightbox from "@/components/VideoLightbox";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Dave Anderson's music — two albums and three singles. Stream Juliet, It's You, Left on the Line, These Lies That Divide Us and Wish It All Away.",
};

type Link = { label: string; href: string };

interface Release {
  title: string;
  kind: "Album" | "Single";
  /** Shown after the kind, e.g. "2023" or "2 songs". */
  meta: string;
  /** Spotify album ID — drives the embedded player. */
  spotifyId: string;
  blurb?: string;
  /** Flags the newest release. */
  isNew?: boolean;
  links: Link[];
}

const SPOTIFY_ARTIST = "https://open.spotify.com/artist/2RVUfORnevFzmIpoLRaM5m";

const albums: Release[] = [
  {
    title: "These Lies That Divide Us",
    kind: "Album",
    meta: "2023",
    spotifyId: "2nrNpSbpWPsZaDOyfu3EaB",
    blurb:
      "Second full-length. Rock, storytelling, raw emotion. Recorded in Elsternwick with Cam McKenzie, plus a day at Simon Burke's rural barn for Hammond and keys.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/2nrNpSbpWPsZaDOyfu3EaB" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/these-lies-that-divide-us/1695041837" },
      { label: "Tidal (HD)", href: "https://tidal.com/browse/album/302506464" },
    ],
  },
  {
    title: "Wish It All Away",
    kind: "Album",
    meta: "2009",
    spotifyId: "1zX2Q7Dq2zTJ8Ksn5ChJQ6",
    blurb:
      "Debut album. 4/5 in the Sydney Morning Herald, 3.5/5 in the Sunday Telegraph. A track was placed on the US ABC drama The Lying Game.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/1zX2Q7Dq2zTJ8Ksn5ChJQ6" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/wish-it-all-away/280155032" },
      { label: "Tidal (HD)", href: "https://tidal.com/browse/album/64815718" },
    ],
  },
];

const singles: Release[] = [
  {
    title: "Juliet",
    kind: "Single",
    meta: "2026",
    spotifyId: "7e3HCXaVfAGaObud37klsF",
    isNew: true,
    blurb: "Out now — released 26 November 2026.",
    links: [{ label: "Spotify", href: "https://open.spotify.com/album/7e3HCXaVfAGaObud37klsF" }],
  },
  {
    title: "It's You",
    kind: "Single",
    meta: "2025",
    spotifyId: "2HH2YDNV4pzOqyDLcRfJqD",
    links: [{ label: "Spotify", href: "https://open.spotify.com/album/2HH2YDNV4pzOqyDLcRfJqD" }],
  },
  {
    title: "Left on the Line",
    kind: "Single",
    meta: "2 songs",
    spotifyId: "7bWqMwrCLpkjxeX4oZNfOh",
    blurb:
      "Will You Wait and Half a Man — two songs left off Wish It All Away, released on their own.",
    links: [
      { label: "Spotify", href: "https://open.spotify.com/album/7bWqMwrCLpkjxeX4oZNfOh" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/left-on-the-line-single/1508778294" },
    ],
  },
];

const credits = [
  ["Dave Anderson", "Singer/songwriter, acoustic, vocals, piano"],
  ["Cam McKenzie", "Engineering and production, guitar, cello, bass"],
  ["Simon Burke", "Piano, Hammond, piano accordion"],
  ["Bourby Webster", "Viola"],
  ["Jeff Consi", "Percussion"],
  ["Russell Robertson", "Guitar on Ghost"],
];

function StreamLinks({ links }: { links: Link[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-rule hover:border-brass hover:text-brass text-ink-soft transition-colors font-medium px-4 py-2 rounded-full text-xs"
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}

function SpotifyPlayer({ id, title, height }: { id: string; title: string; height: number }) {
  return (
    <iframe
      src={`https://open.spotify.com/embed/album/${id}?utm_source=generator&theme=0`}
      title={`${title} on Spotify`}
      width="100%"
      height={height}
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      className="rounded-xl border-0 block bg-kraft-alt"
    />
  );
}

function ReleaseCard({ r, playerHeight }: { r: Release; playerHeight: number }) {
  return (
    <div className="flex flex-col">
      <SpotifyPlayer id={r.spotifyId} title={r.title} height={playerHeight} />
      <div className="mt-6">
        <p className="eyebrow eyebrow-verdigris">
          {r.isNew && <span className="text-brass">New · </span>}
          {r.kind} · {r.meta}
        </p>
        <h3 className="font-serif text-3xl font-light mt-2 leading-tight">{r.title}</h3>
        {r.blurb && <p className="mt-3 text-ink-soft leading-relaxed">{r.blurb}</p>}
        <StreamLinks links={r.links} />
      </div>
    </div>
  );
}

export default function MusicPage() {
  return (
    <>
      <PageHeader
        eyebrow="Music"
        title={
          <>
            Songs about{" "}
            <span className="italic text-brass">the things that divide</span>{" "}
            and the things that hold.
          </>
        }
        lede={
          <>
            Two albums. Three singles. Newest is{" "}
            <span className="text-ink">Juliet</span>, out now. Press play, or{" "}
            <a
              href={SPOTIFY_ARTIST}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brass hover:underline"
            >
              follow on Spotify
            </a>
            .
          </>
        }
      />

      {/* Albums */}
      <section className="border-b border-rule">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20">
          <h2 className="eyebrow mb-10">Albums</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {albums.map((a) => (
              <ReleaseCard key={a.spotifyId} r={a} playerHeight={452} />
            ))}
          </div>
        </div>
      </section>

      {/* Singles */}
      <section className="border-b border-rule bg-kraft-soft">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20">
          <h2 className="eyebrow mb-10">Singles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {singles.map((s) => (
              <ReleaseCard key={s.spotifyId} r={s} playerHeight={232} />
            ))}
          </div>
        </div>
      </section>

      {/* Making of These Lies That Divide Us */}
      <section>
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4">The making of</p>
            <h2 className="font-serif text-4xl font-light leading-tight">
              These Lies That Divide Us
            </h2>
            <p className="mt-4 text-ink-soft leading-relaxed">
              A short doco on how the album came together.
            </p>
            <dl className="mt-8 divide-y divide-rule border-y border-rule">
              {credits.map(([name, role]) => (
                <div key={name} className="py-3 grid grid-cols-5 gap-4 text-sm">
                  <dt className="col-span-2 font-medium text-ink">{name}</dt>
                  <dd className="col-span-3 text-ink-soft">{role}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7">
            <VideoLightbox videoId="CHUhTh0YDaA" title="Recording These Lies That Divide Us">
              <div className="aspect-video overflow-hidden rounded-md border border-rule bg-ink relative">
                <img
                  src="/media/cropped-dave-1-7cdaff00.jpg"
                  alt="Dave Anderson in the studio recording These Lies That Divide Us"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 rounded-full bg-brass text-ink flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <svg width="18" height="18" viewBox="0 0 14 14" fill="currentColor" aria-hidden>
                      <path d="M2 1l11 6-11 6z" />
                    </svg>
                  </span>
                </span>
              </div>
            </VideoLightbox>
          </div>
        </div>
      </section>
    </>
  );
}
