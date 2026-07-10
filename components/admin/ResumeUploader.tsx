"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ResumeUploaderProps {
  label?: string;
  value?: string;
  onChange: (url: string) => void;
  helpText?: string;
  error?: string;
}

export function ResumeUploader({ label, value, onChange, helpText, error }: ResumeUploaderProps) {
  const [statusText, setStatusText] = useState<string | null>(null);
  const uploading = statusText !== null;
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function uploadFile(file: File) {
    if (file.type !== "application/pdf") {
      setUploadError("Please upload a PDF file.");
      return;
    }

    setUploadError(null);
    setStatusText("Uploading…");

    const body = new FormData();
    body.append("file", file);
    body.append("storagePath", "resume");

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
    e.target.value = "";
  }

  const displayError = uploadError ?? error;
  const filename = value ? decodeURIComponent(value.split("/").pop() ?? "resume.pdf") : null;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <span className="text-sm font-semibold text-portfolio-text">{label}</span>
      )}

      {value ? (
        /* ── Uploaded state ── */
        <div className="flex items-center gap-4 rounded-xl border border-portfolio-accent/20 bg-portfolio-charcoal px-4 py-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-portfolio-accent/10">
            <svg className="h-5 w-5 text-portfolio-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-sm font-semibold text-portfolio-text">{filename}</p>
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-portfolio-accent hover:underline"
            >
              Preview PDF ↗
            </a>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="rounded-lg bg-portfolio-surfaceDark px-3 py-1.5 text-xs font-bold text-portfolio-text transition-colors hover:bg-portfolio-background disabled:opacity-50"
            >
              {uploading ? statusText : "Replace"}
            </button>
            <button
              type="button"
              onClick={() => onChange("")}
              disabled={uploading}
              className="rounded-lg bg-red-600/80 px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-red-500 disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        /* ── Drop zone ── */
        <div
          role="button"
          tabIndex={0}
          aria-label="Upload PDF resume"
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragEnter={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => !uploading && inputRef.current?.click()}
          onKeyDown={(e) => e.key === "Enter" && !uploading && inputRef.current?.click()}
          className={cn(
            "flex min-h-[140px] cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-portfolio-accent",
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <div className="text-center px-4">
                <p className={cn("text-sm font-semibold transition-colors", dragOver ? "text-portfolio-accent" : "text-portfolio-text")}>
                  {dragOver ? "Drop PDF here" : "Drag & drop or click to browse"}
                </p>
                <p className="mt-0.5 text-xs text-portfolio-textMuted">PDF only · max 20 MB</p>
              </div>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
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
