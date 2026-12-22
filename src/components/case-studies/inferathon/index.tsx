"use client";

import dynamic from "next/dynamic";

/**
 * Entry point for the case study route. Loading the story through a client-side dynamic import keeps its code
 * (and the Hairline figures) in its own chunk, so other case studies on the same route don't download it.
 * The story is still server-rendered.
 */
const InferathonStory = dynamic(() => import("./InferathonStory"));

export default function Inferathon() {
  return <InferathonStory />;
}
