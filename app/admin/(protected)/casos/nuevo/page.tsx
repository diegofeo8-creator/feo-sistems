import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Al entrar a + Nuevo caso:
 * 1) Crea un borrador en Supabase
 * 2) Redirige a la página de edición completa (misma que ya funciona al editar)
 *
 * El redirect se hace acá en la página (Server Component), no dentro de una
 * Server Action invocada durante el render — eso era lo que tiraba el error.
 */
export default async function NuevoCasoPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Slug único simple para el borrador (se puede cambiar al guardar el título real)
  const slug = `borrador-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const { data, error } = await supabase
    .from("servicios")
    .insert({
      title: "Nuevo caso (borrador)",
      slug,
      published: false,
    })
    .select("id")
    .single();

  if (error || !data?.id) {
    redirect(
      `/admin?error=` +
        encodeURIComponent(error?.message ?? "No se pudo crear el borrador del caso.")
    );
  }

  revalidatePath("/admin");
  // Redirect directo desde el Server Component — patrón soportado por Next.js
  redirect(`/admin/casos/${data.id}/editar`);
}
