import { useEffect, useRef, useState, type DragEvent } from "react";
import { ImagePlus } from "lucide-react";

interface Props {
  label: string;
  src?: string; // optional image from public/images/
  className?: string;
}

// A click-or-drop area. Choosing an image shows a preview in the browser only.
// To publish a picture, save it in public/images/ and set its path in site.ts.
export default function ImageDropZone({ label, src, className = "" }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    setPreview(URL.createObjectURL(file));
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const shown = preview ?? src ?? null;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Add image: ${label}`}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
      }}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
      className={`relative flex cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition ${
        dragging ? "border-brand-red bg-brand-blush" : "border-brand-line bg-white hover:border-brand-red"
      } ${className}`}
    >
      {shown ? (
        <img src={shown} alt={label} className="h-full w-full object-cover" />
      ) : (
        <div className="flex flex-col items-center gap-2 p-4 text-center text-sm text-muted">
          <ImagePlus size={28} className="text-brand-red" aria-hidden="true" />
          <span className="font-medium text-ink">{label}</span>
          <span className="text-xs">Click or drop an image here</span>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
