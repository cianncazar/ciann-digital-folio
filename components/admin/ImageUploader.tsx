"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { compressImage } from "@/lib/compress-image";

interface ImageUploaderProps {
  label?: string;
  value?: string;
  onChange: (url: string) => void;
  /** Storage path prefix inside the portfolio-public bucket, e.g. "profile" or "projects" */
  storagePath: string;
  accept?: string;
  helpText?: string;
  error?: string;
}

export function ImageUploader({
  label,
  value,
  onChange,
  storagePath,
  accept = "image/*",
  helpText,
  error,
}: ImageUploaderProps) {
  const [statusText, setStatusText] = useState<string | null>(null);
  const uploading = statusText !== null;
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function uploadFile(file: File) {
    if (!file.type.startsWith("image/")) {
      setUploadError("Please upload an image file (PNG, JPG, WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image must be under 5 MB.");
      return;
    }

    setUploadError(null);
    setStatusText("Compressing…");
    const compressed = await compressImage(file);

    setStatusText("Uploading…");
    const body = new FormData();
    body.append("file", compressed);
    body.append("storagePath", storagePath);

    let res: Response;
    try {
      res = await fetch("/api/admin/upload", { method: "POST", body });
    } catch {
      setUploadError("Network error — could not reach the upload endpoint.");
      setStatusText(null);
      return;
    }

    const json = await res.json().catch(() => ({ error: "Invalid server response." }));

    if (!res.ok) {
      setUploadError(json.error ?? `Upload failed (${res.status}).`);
      setStatusText(null);
      return;
    }

    onChange(json.url as string);
    setStatusText(null);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    // reset so the same file can be re-selected
    e.target.value = "";
  }

  function handleClear() {
    onChange("");
  }

  const displayError = uploadError ?? error;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <span className="text-sm font-semibold text-portfolio-text">{label}</span>
      )}

      {value ? (
        /* ── Preview state ── */
        <div className="relative overflow-hidden rounded-xl border border-portfolio-accent/20 bg-portfolio-charcoal">
          <div className="relative aspect-video w-full">
            <Image
              src={value}
              alt="Uploaded image preview"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 600px"
              unoptimized
            />
          </div>
          {/* Action bar */}
          <div className="absolute right-2 top-2 flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="rounded-lg bg-portfolio-charcoal/85 px-3 py-1.5 text-xs font-bold text-portfolio-text backdrop-blur-sm transition-colors hover:bg-portfolio-surfaceDark disabled:opacity-50"
            >
              {uploading ? statusText : "Replace"}
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={uploading}
              className="rounded-lg bg-red-600/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:bg-red-500 disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        /* ── Drop zone state ── */
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload image"
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragEnter={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && !uploading && inputRef.current?.click()}
          className={cn(
            "flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent",
            dragOver
              ? "border-portfolio-accent bg-portfolio-accent/5 scale-[1.01]"
              : "border-portfolio-surfaceDark bg-portfolio-charcoal hover:border-portfolio-accent/50",
            uploading && "pointer-events-none opacity-70"
          )}
        >
          {uploading ? (
            <>
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-portfolio-accent border-t-transparent" />
              <p className="text-xs font-semibold text-portfolio-textMuted">{statusText}</p>
            </>
          ) : (
            <>
              <svg
                className={cn("h-9 w-9 transition-colors", dragOver ? "text-portfolio-accent" : "text-portfolio-oliveMuted")}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div className="text-center px-4">
                <p className={cn("text-sm font-semibold transition-colors", dragOver ? "text-portfolio-accent" : "text-portfolio-text")}>
                  {dragOver ? "Drop to upload" : "Drag & drop or click to browse"}
                </p>
                <p className="mt-0.5 text-xs text-portfolio-textMuted">
                  PNG · JPG · WebP &nbsp;·&nbsp; max 5 MB
                </p>
              </div>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileInput}
        className="hidden"
        aria-hidden="true"
      />

      {helpText && !displayError && (
        <p className="text-xs text-portfolio-textMuted">{helpText}</p>
      )}
      {displayError && (
        <p className="text-xs text-red-400">{displayError}</p>
      )}
    </div>
  );
}
