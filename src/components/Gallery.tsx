import ImageDropZone from "./ImageDropZone";
import { site } from "../config/site";

export default function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center font-serif text-3xl font-semibold text-ink sm:text-4xl">Gallery</h2>
        <p className="mt-3 text-center text-muted">Click any frame to add a photo.</p>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {site.gallery.map((item, i) => (
            <ImageDropZone key={i} label={item.caption} className="aspect-square w-full" />
          ))}
        </div>
      </div>
    </section>
  );
}
