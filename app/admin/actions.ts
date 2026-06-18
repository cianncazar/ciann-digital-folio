"use server";

import { revalidatePath } from "next/cache";

export async function revalidatePublicPages() {
  revalidatePath("/", "layout");
  revalidatePath("/portfolio", "layout");
  revalidatePath("/portfolio/[slug]", "page");
  revalidatePath("/contact", "layout");
}
