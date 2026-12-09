import { Suspense } from "react";
import { TimelineExperience } from "@/components/timeline/timeline-experience";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="p-8 text-[#8a8278]">Loading timeline…</div>}>
      <TimelineExperience />
    </Suspense>
  );
}