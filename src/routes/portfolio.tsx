import { createFileRoute } from "@tanstack/react-router";
import photo1 from "@/assets/photo-1.jpg";
import photo2 from "@/assets/photo-2.jpg";
import photo3 from "@/assets/photo-3.jpg";
import photo4 from "@/assets/photo-4.jpg";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Kevin Shao" },
      { name: "description", content: "Photography and life moments." },
      { property: "og:title", content: "Portfolio — Kevin Shao" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: PhotosPage,
});

const photos = [
  { src: photo1, caption: "Lake, before sunrise", place: "Lago di Braies, IT" },
  { src: photo2, caption: "Alley, golden hour", place: "Lisbon, PT" },
  { src: photo3, caption: "Steam, a quiet morning", place: "At home" },
  { src: photo4, caption: "First footprints", place: "Erg Chebbi, MA" },
  { src: photo2, caption: "Doorway, late afternoon", place: "Porto, PT" },
  { src: photo3, caption: "Morning ritual", place: "At home" },
  { src: photo1, caption: "Fog over the valley", place: "Dolomites, IT" },
  { src: photo4, caption: "Empty road", place: "Sahara, MA" },
];

function PhotosPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-6 py-16 md:px-12 lg:px-24">
      <div className="mb-12">
        <h1 className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Portfolio
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          An ongoing diary of light, places, and ordinary moments. Mostly film.
        </p>
      </div>

      {/* Masonry grid */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((p, i) => (
          <figure key={i} className="mb-4 break-inside-avoid">
            <div className="overflow-hidden rounded-sm bg-card">
              <img
                src={p.src}
                alt={p.caption}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="mt-2 flex items-baseline justify-between px-0.5 text-xs">
              <span className="italic text-muted-foreground">{p.caption}</span>
              <span className="font-mono text-muted-foreground/60">{p.place}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
