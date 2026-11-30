import Link from "next/link";
import { cn } from "cn";

// Ім'я є, лише коли RLS віддала картку: терапевтові після початку слоту представлення дають client_id без імені — тоді
// посилання немає, бо картка відкрилась би відмовою. Підкреслення постійне: у рядку тексту посилання не лише кольором.
export function ClientLink({ id, name, className }: { id: string | null; name: string | null; className?: string }) {
  if (!id || !name) return null;
  return (
    <Link
      href={`/clients/${id}`}
      className={cn("rounded-sm text-primary underline underline-offset-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring", className)}
    >
      {name}
    </Link>
  );
}
