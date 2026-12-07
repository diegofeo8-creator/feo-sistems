import CaseForm from "@/components/admin/CaseForm";
import { getproductos } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";
import { createCase } from "../actions";

export default async function NuevoCasoPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();

  // Mismos datos que usa la página de edición, para que el formulario
  // de creación tenga exactamente los mismos campos (categoría + tipo de servicio).
  const [productos, { data: categoriasServicios }] = await Promise.all([
    getproductos(),
    supabase.from("categorias_servicios").select("id, name, slug"),
  ]);

  return (
    <div>
      <h1 className="font-heading font-bold text-2xl mb-8">Nuevo caso</h1>
      {error && (
        <p className="bg-red-950/40 border border-red-400/40 text-red-300 text-sm rounded-sm px-4 py-3 mb-6">
          Error al guardar: {error}
        </p>
      )}

      <CaseForm
        action={createCase}
        productos={productos}
        categoriasServicios={categoriasServicios ?? []}
        submitLabel="Crear caso"
      />

      <p className="text-muted text-sm mt-6 max-w-2xl">
        Completá los textos y guardá. Al crear el caso vas a ir automáticamente a su página de
        edición, donde podés subir fotos, videos (archivo o YouTube/Vimeo) y la normativa.
      </p>
    </div>
  );
}
