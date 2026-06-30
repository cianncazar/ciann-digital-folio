const MAX_WIDTH = 1920;
const MAX_HEIGHT = 1080;
// Stepped quality levels tried in order until the output fits under TARGET_MAX_BYTES
const QUALITY_STEPS = [0.82, 0.70, 0.55, 0.40];
const TARGET_MAX_BYTES = 4.5 * 1024 * 1024;

/**
 * Compresses an image file using the Canvas API.
 * - Scales down to fit within MAX_WIDTH × MAX_HEIGHT (preserving aspect ratio)
 * - Outputs WebP, stepping down quality until the result is under 4.5 MB
 * - GIFs are returned as-is to preserve animation
 * - Falls back to the original if all attempts produce a larger file
 */
export async function compressImage(
  file: File,
  maxWidth = MAX_WIDTH,
  maxHeight = MAX_HEIGHT,
): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") {
    return file;
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);

      let { width, height } = img;

      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      let step = 0;
      function tryEncode() {
        canvas.toBlob(
          (blob) => {
            if (!blob) { resolve(file); return; }
            const isLast = step === QUALITY_STEPS.length - 1;
            if (blob.size <= TARGET_MAX_BYTES || isLast) {
              // Always prefer compressed over original for large source files
              const webpName = file.name.replace(/\.[^.]+$/, ".webp");
              resolve(
                blob.size < file.size
                  ? new File([blob], webpName, { type: "image/webp" })
                  : file
              );
            } else {
              step++;
              tryEncode();
            }
          },
          "image/webp",
          QUALITY_STEPS[step]
        );
      }
      tryEncode();
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}
