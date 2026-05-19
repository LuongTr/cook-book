"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { lockApp } from "@/lib/auth";

export async function lockAppAction() {
  await lockApp();
  revalidatePath("/", "layout");
  redirect("/unlock");
}
