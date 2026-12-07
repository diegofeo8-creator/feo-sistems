import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import RedirectClient from "@/components/admin/RedirectClient";

export const dynamic = "force-dynamic";

/**
 * + Nuevo caso:
 * 1) Crea borrador en Supabase (servicios)
 * 2) Redirige al editor con el id real, desde el CLIENTE
 *    (mismo camino que "Editar" en el listado, que ya funciona)
 *
 * No usamos redirect() de servidor acá porque en este flujo
 * (insert + redirect en la misma request) estaba tirando el
 * Application error / Digest en producción.
 */
export default async function NuevoCasoPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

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
    // Este redirect sí es seguro: vamos al listado con mensaje, sin otra página compleja
    redirect(
      `/admin?error=` +
        encodeURIComponent(error?.message ?? "No se pudo crear el borrador del caso.")
    );
  }

  const editHref = `/admin/casos/${data.id}/editar`;

  // Navegación cliente → misma ruta que el botón Editar del listado
  return <RedirectClient href={editHref} />;
}
