import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/events", destination: "/speaking", permanent: true },
      { source: "/events/keynotes", destination: "/speaking", permanent: true },
      { source: "/events/content", destination: "/speaking", permanent: true },
      { source: "/events/video-storytelling", destination: "/media", permanent: true },
      { source: "/speaking/content", destination: "/speaking", permanent: true },
      { source: "/speaking/video", destination: "/media", permanent: true },
      // "You have six months" existed at two URLs with no canonical between
      // them: the designed page at /six-months and a full second copy at
      // /blog/you-have-six-months. Same argument, two competing canonicals on
      // one domain. /six-months wins because it is the designed experience and
      // the one /ai-native points at.
      {
        source: "/blog/you-have-six-months",
        destination: "/six-months",
        permanent: true,
      },
      // Travel diary retired; /passions hub collapsed to its one remaining page.
      { source: "/passions", destination: "/passions/peloton", permanent: true },
      { source: "/passions/travel", destination: "/passions/peloton", permanent: true },
    ];
  },
};

export default nextConfig;
