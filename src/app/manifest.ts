import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BIMIT — Bhubaneswar Institute of Management and Information Technology",
    short_name: "BIMIT",
    description:
      "AICTE Approved & BPUT Affiliated Management Institute in Bhubaneswar (Est. 1995, OJEE Code: BIM).",
    start_url: "/",
    display: "standalone",
    background_color: "#071229",
    theme_color: "#0f295c",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
