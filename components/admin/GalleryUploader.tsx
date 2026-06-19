"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { compressImage } from "@/lib/compress-image";

export interface GalleryItem {
  image_url: string;
  alt_text: string;
  caption: string;
}

interface GalleryUploaderProps {
  label?: string;
  items: GalleryItem[];
  onChange: (items: GalleryItem[]) => void;
}

export function GalleryUploader({ label, items, onChange }: GalleryUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [statusText, setStatusText] = useState<string | null>(null);
  const uploading = statusText !== null;
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  async function uploadFiles(files: File[]) {
    const valid = files.filter(
      (f) => f.type.startsWith("image/") && f.size <= 5 * 1024 * 1024
    );
    const skipped = files.length - valid.length;
    if (valid.length === 0) {
      setUploadError("No valid images selected (must be image files under 5 MB).");
      return;
    }

    setUploadError(null);
    const added: GalleryItem[] = [];
    const total = valid.length;

    for (let i = 0; i < total; i++) {
      setStatusText(total > 1 ? `Compressing ${i + 1} of ${total}…` : "Compressing…");
      const compressed = await compressImage(valid[i]);

      setStatusText(total > 1 ? `Uploading ${i + 1} of ${total}…` : "Uploading…");
      const body = new FormData();
      body.append("file", compressed);
      body.append("storagePath", "projects");

      try {
        const res = await fetch("/api/admin/upload", { method: "POST", body });
        const json = await res.json().catch(() => ({ error: "Invalid server response." }));
        if (!res.ok) {
          setUploadError(json.error ?? `Upload failed (${res.status}).`);
        } else {
          added.push({ image_url: json.url as string, alt_text: "", caption: "" });
        }
      } catch {
        setUploadError("Network error — could not reach the upload endpoint.");
      }
    }

    if (added.length > 0) onChange([...items, ...added]);
    if (skipped > 0) setUploadError(`${skipped} file(s) skipped — must be images under 5 MB.`);
    setStatusText(null);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length) uploadFiles(files);
    e.target.value = "";
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
    if (files.length) uploadFiles(files);
  }

  function remove(index: number) {
    onChange(items.filter((_, i) => i !== index));
  }

  function update(index: number, field: "alt_text" | "caption", value: string) {
    onChange(items.map((item, i) => (i === index ? { ...item, [field]: value } : item)));
  }

  function move(index: number, direction: -1 | 1) {
    const next = index + direction;
    if (next < 0 || next >= items.length) return;
    const updated = [...items];
    [updated[index], updated[next]] = [updated[next], updated[index]];
    onChange(updated);
  }

  return (
    <div className="flex flex-col gap-3">
      {label && <span className="text-sm font-semibold text-portfolio-text">{label}</span>}

      {items.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={`${item.image_url}-${i}`}
              className="flex flex-col gap-1.5 overflow-hidden rounded-xl border border-portfolio-accent/10 bg-portfolio-charcoal"
            >
              <div className="relative aspect-video">
                <Image
                  src={item.image_url}
                  alt={item.alt_text || "Gallery image"}
                  fill
                  className="object-cover"
                  unoptimized
                  sizes="(max-width: 640px) 50vw, 33vw"
                />
                <div className="absolute right-1.5 top-1.5 flex gap-1">
                  <button
                    type="button"
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="rounded bg-portfolio-charcoal/80 px-1.5 py-0.5 text-xs font-bold text-portfolio-text backdrop-blur-sm disabled:opacity-30"
                  >↑</button>
                  <button
                    type="button"
                    onClick={() => move(i, 1)}
                    disabled={i === items.length - 1}
                    className="rounded bg-portfolio-charcoal/80 px-1.5 py-0.5 text-xs font-bold text-portfolio-text backdrop-blur-sm disabled:opacity-30"
                  >↓</button>
                  <button
                    type="button"
                    onClick={() => remove(i)}
                    className="rounded bg-red-600/80 px-1.5 py-0.5 text-xs font-bold text-white backdrop-blur-sm hover:bg-red-500"
                  >✕</button>
                </div>
              </div>
              <div className="flex flex-col gap-1 px-2 pb-2">
                <input
                  type="text"
                  placeholder="Alt text"
                  value={item.alt_text}
                  onChange={(e) => update(i, "alt_text", e.target.value)}
                  className="w-full rounded bg-portfolio-background px-2 py-1 text-xs text-portfolio-text placeholder:text-portfolio-textMuted focus:outline-none focus:ring-1 focus:ring-portfolio-accent"
                />
                <input
                  type="text"
                  placeholder="Caption (optional)"
                  value={item.caption}
                  onChange={(e) => update(i, "caption", e.target.value)}
                  className="w-full rounded bg-portfolio-background px-2 py-1 text-xs text-portfolio-text placeholder:text-portfolio-textMuted focus:outline-none focus:ring-1 focus:ring-portfolio-accent"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        role="button"
        tabIndex={0}
        aria-label="Upload gallery image"
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragEnter={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        onKeyDown={(e) => e.key === "Enter" && !uploading && inputRef.current?.click()}
        className={cn(
          "flex min-h-[100px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent",
          dragOver
            ? "border-portfolio-accent bg-portfolio-accent/5 scale-[1.01]"
            : "border-portfolio-surfaceDark bg-portfolio-charcoal hover:border-portfolio-accent/50",
          uploading && "pointer-events-none opacity-70"
        )}
      >
        {uploading ? (
          <>
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-portfolio-accent border-t-transparent" />
            <p className="text-xs font-semibold text-portfolio-textMuted">{statusText}</p>
          </>
        ) : (
          <>
            <svg
              className={cn("h-7 w-7 transition-colors", dragOver ? "text-portfolio-accent" : "text-portfolio-oliveMuted")}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
            </svg>
            <p className={cn("text-sm font-semibold transition-colors", dragOver ? "text-portfolio-accent" : "text-portfolio-text")}>
              {dragOver ? "Drop to add" : "Add images to gallery"}
            </p>
            <p className="text-xs text-portfolio-textMuted">PNG · JPG · WebP · max 5 MB each · select multiple</p>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFileInput}
        className="hidden"
        aria-hidden="true"
      />

      {uploadError && <p className="text-xs text-red-400">{uploadError}</p>}
    </div>
  );
}
