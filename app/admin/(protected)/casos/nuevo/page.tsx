import { createDraftCase } from "../actions";

/**
 * Al entrar a /admin/casos/nuevo se crea un borrador en la base
 * y se redirige a /admin/casos/[id]/editar, que es el formulario
 * completo (textos + MediaManager + RegulationsManager).
 * No hay un segundo formulario incompleto.
 */
export default async function NuevoCasoPage() {
  await createDraftCase();
}
