import Image from "next/image";
import Link from "next/link";
import { FOTOS_AUTORES, autoresDe, ordenados } from "@/lib/imprensa";

// As caras de quem escreve os artigos de opinião (separador Artigos em /imprensa). Cada cara leva à lista só com os
// artigos dessa pessoa (/imprensa/artigos?autor=...). Sem o número de artigos (pedido do Ivo, 05/12/2026).
export default function AutoresArtigos() {
  const autores = autoresDe(ordenados("artigos"));
  if (autores.length < 2) return null;
  const iniciais = (nome: string) => nome.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("");
  return (
    <section className="mt-14 border-t border-navy/10 pt-10">
      <h3 className="font-display text-3xl font-bold text-navy">Quem escreve</h3>
      <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-8">
        {autores.map((a) => {
          const foto = FOTOS_AUTORES[a.nome];
          return (
            <li key={a.slug}>
              <Link href={`/imprensa/artigos?autor=${a.slug}`} className="group flex w-32 flex-col items-center text-center md:w-40">
                {foto ? (
                  <Image
                    src={foto}
                    alt=""
                    width={160}
                    height={160}
                    sizes="(min-width: 768px) 160px, 128px"
                    className="h-32 w-32 rounded-full shadow-lg ring-4 ring-white transition group-hover:-translate-y-1 group-hover:ring-pink md:h-40 md:w-40"
                  />
                ) : (
                  <span aria-hidden className="grid h-32 w-32 place-items-center rounded-full bg-[#009de0] text-4xl font-bold text-white shadow-lg ring-4 ring-white transition group-hover:-translate-y-1 group-hover:ring-pink md:h-40 md:w-40">
                    {iniciais(a.nome)}
                  </span>
                )}
                <span className="mt-4 font-bold text-navy group-hover:text-cyan-dark">{a.nome}</span>
                <span className="text-sm font-bold text-cyan-dark">Ver artigos →</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
