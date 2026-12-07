"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Redirección del lado del cliente.
 * Evita el error de servidor al usar redirect() de Next justo después
 * de crear un registro en la misma request del Server Component.
 */
export default function RedirectClient({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(href);
  }, [href, router]);

  return (
    <div className="min-h-[40vh] flex flex-col items-center justify-center gap-3 text-center px-6">
      <p className="font-heading text-lg text-paper">Abriendo el editor…</p>
      <p className="text-muted text-sm">
        Si no redirige solo,{" "}
        <a href={href} className="text-accent underline hover:opacity-90">
          hacé clic acá
        </a>
        .
      </p>
    </div>
  );
}
