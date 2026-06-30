import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

const BUCKET = "portfolio-public";
const MAX_BYTES = 20 * 1024 * 1024; // 20 MB — raster images are compressed client-side before upload; GIFs/SVGs bypass compression
const ALLOWED_MIME = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];

export async function POST(request: NextRequest) {
  // Require authenticated admin session
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = formData.get("file");
  const storagePath = formData.get("storagePath");

  if (!(file instanceof File) || typeof storagePath !== "string" || !storagePath) {
    return NextResponse.json({ error: "Missing file or storagePath" }, { status: 400 });
  }

  if (!ALLOWED_MIME.includes(file.type)) {
    return NextResponse.json({ error: "Only image files are allowed (PNG, JPG, WebP, GIF, SVG)." }, { status: 400 });
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "File must be under 20 MB." }, { status: 400 });
  }

  const admin = createAdminClient();

  // Ensure bucket exists and is always public
  const { data: buckets } = await admin.storage.listBuckets();
  if (!buckets?.some((b) => b.id === BUCKET)) {
    const { error: bucketErr } = await admin.storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: MAX_BYTES,
      allowedMimeTypes: ALLOWED_MIME,
    });
    if (bucketErr) {
      return NextResponse.json({ error: `Could not create storage bucket: ${bucketErr.message}` }, { status: 500 });
    }
  } else {
    await admin.storage.updateBucket(BUCKET, { public: true, fileSizeLimit: MAX_BYTES });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const filename = `${storagePath}/${Date.now()}.${ext}`;
  const buffer = await file.arrayBuffer();

  const { error: uploadErr } = await admin.storage
    .from(BUCKET)
    .upload(filename, buffer, { upsert: true, contentType: file.type });

  if (uploadErr) {
    return NextResponse.json({ error: uploadErr.message }, { status: 500 });
  }

  const base = process.env.NEXT_PUBLIC_SUPABASE_URL!.replace(/\/$/, "");
  const publicUrl = `${base}/storage/v1/object/public/${BUCKET}/${filename}`;

  return NextResponse.json({ url: publicUrl });
}
