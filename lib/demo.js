import { supabasePublic } from "@/lib/supabase";
import { SITE } from "@/lib/site";

// Slug undangan contoh = undangan yang dicentang "Jadikan undangan demo" di admin.
// Bila belum ada (atau kolom is_demo belum dibuat), pakai SITE.demoSlug.
export async function getDemoSlug() {
  try {
    const { data } = await supabasePublic()
      .from("invitations")
      .select("slug")
      .eq("is_demo", true)
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    return data?.slug || SITE.demoSlug;
  } catch {
    return SITE.demoSlug;
  }
}
