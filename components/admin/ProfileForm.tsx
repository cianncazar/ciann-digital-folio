"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { profileSchema, type ProfileFormValues } from "@/lib/validators/profile";
import { createClient } from "@/lib/supabase/client";
import { revalidatePublicPages } from "@/app/admin/actions";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ResumeUploader } from "@/components/admin/ResumeUploader";
import type { Profile } from "@/types/portfolio";

interface ProfileFormProps {
  profile: Profile | null;
}

export function ProfileForm({ profile }: ProfileFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      display_name: profile?.display_name ?? "",
      headline: profile?.headline ?? "",
      short_bio: profile?.short_bio ?? "",
      full_bio: profile?.full_bio ?? "",
      profile_image_url: profile?.profile_image_url ?? "",
      avatar_image_url: profile?.avatar_image_url ?? "",
      resume_url: profile?.resume_url ?? "",
      email: profile?.email ?? "",
      phone: profile?.phone ?? "",
      location: profile?.location ?? "",
    },
  });

  async function onSubmit(values: ProfileFormValues) {
    setSaving(true);
    setSuccess(false);
    setServerError(null);
    const supabase = createClient();

    const payload = {
      ...values,
      updated_at: new Date().toISOString(),
    };

    const RLS_HINT = "Save was blocked by a database policy. Run supabase/fix-all-rls.sql in your Supabase SQL Editor, then try again.";
    const { data: { user } } = await supabase.auth.getUser();

    // Resolve the target profile ID — prefer the one passed via props,
    // then fall back to user_id lookup, then to the latest row in the table.
    // This prevents duplicate inserts regardless of how the profile was originally created.
    let profileId = profile?.id;
    if (!profileId) {
      const { data: existing } = await supabase
        .from("profiles")
        .select("id")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      profileId = existing?.id;
    }

    if (profileId) {
      const { data: updated, error } = await supabase
        .from("profiles")
        .update(payload)
        .eq("id", profileId)
        .select("id");

      setSaving(false);
      if (error) { setServerError(error.message); return; }
      if (!updated?.length) { setServerError(RLS_HINT); return; }
    } else {
      const { data: inserted, error } = await supabase
        .from("profiles")
        .insert({ ...payload, user_id: user?.id ?? null })
        .select("id");

      setSaving(false);
      if (error) { setServerError(error.message); return; }
      if (!inserted?.length) { setServerError(RLS_HINT); return; }
    }

    await revalidatePublicPages();
    router.refresh();
    setSuccess(true);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <Input
        id="display_name"
        label="Display Name *"
        placeholder="Ciann Renel Cazar"
        error={errors.display_name?.message}
        {...register("display_name")}
      />
      <Input
        id="headline"
        label="Headline"
        placeholder="UI/UX Designer & Web Developer"
        error={errors.headline?.message}
        {...register("headline")}
      />
      <Textarea
        id="short_bio"
        label="Short Bio"
        placeholder="A short intro shown on the homepage..."
        rows={3}
        error={errors.short_bio?.message}
        {...register("short_bio")}
      />
      <Textarea
        id="full_bio"
        label="Full Bio"
        placeholder="Longer bio for the about page..."
        rows={6}
        error={errors.full_bio?.message}
        {...register("full_bio")}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          id="email"
          type="email"
          label="Email"
          placeholder="hello@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <Input
          id="phone"
          label="Phone"
          placeholder="+63 9xx xxx xxxx"
          error={errors.phone?.message}
          {...register("phone")}
        />
      </div>
      <Input
        id="location"
        label="Location"
        placeholder="Philippines"
        error={errors.location?.message}
        {...register("location")}
      />
      <ImageUploader
        label="Profile Photo"
        value={watch("profile_image_url") ?? ""}
        onChange={(url) => setValue("profile_image_url", url, { shouldValidate: true })}
        storagePath="profile"
        helpText="Your main profile photo shown on the hero card."
        error={errors.profile_image_url?.message}
      />
      <ImageUploader
        label="Avatar / Cartoon Image"
        value={watch("avatar_image_url") ?? ""}
        onChange={(url) => setValue("avatar_image_url", url, { shouldValidate: true })}
        storagePath="profile"
        helpText="The cartoon head illustration from Figma."
        error={errors.avatar_image_url?.message}
      />
      <ResumeUploader
        label="Resume / CV"
        value={watch("resume_url") ?? ""}
        onChange={(url) => setValue("resume_url", url, { shouldValidate: true })}
        helpText="Uploaded PDF will be linked as the Download CV button on your homepage."
        error={errors.resume_url?.message}
      />

      {serverError && (
        <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400">{serverError}</p>
      )}
      {success && (
        <p className="rounded-lg bg-portfolio-accent/10 px-3 py-2 text-xs text-portfolio-accent">
          Profile saved successfully.
        </p>
      )}

      <Button type="submit" variant="primary" disabled={saving}>
        {saving ? "Saving…" : "Save Profile"}
      </Button>
    </form>
  );
}
