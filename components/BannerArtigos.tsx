import Image from "next/image";
import Link from "next/link";
import { FOTOS_AUTORES, autoresDe, ordenados } from "@/lib/imprensa";

// Banner fixo dos artigos de opinião, no carrossel da página inicial a seguir aos Dados da Trofa e antes do Metro (pedido do Ivo, 05/12/2026): leva à
// lista dos artigos, com as caras de quem escreve e o título do mais recente. Mesmo desenho do banner do coordenador.
export default function BannerArtigos() {
  const artigos = ordenados("artigos");
  if (!artigos.length) return null;
  const autores = autoresDe(artigos);
  const recente = artigos[0];
  // Até 3 autores numa linha; com 4 ou mais, grelha (4 numa linha no telemóvel, 2 × 2 no computador) com caras mais pequenas no telemóvel.
  const muitos = autores.length >= 4;
  const cara = muitos
    ? "h-16 w-16 sm:h-24 sm:w-24 md:h-24 md:w-24 lg:h-32 lg:w-32 xl:h-36 xl:w-36"
    : "h-20 w-20 sm:h-28 sm:w-28 md:h-24 md:w-24 lg:h-32 lg:w-32 xl:h-36 xl:w-36";
  const iniciais = (nome: string) => nome.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("");

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6">
      <Link
        href="/imprensa/artigos"
        aria-label={`Opiniões liberais. Os artigos dos membros da IL Trofa. Mais recente: ${recente.titulo}. Ler os artigos`}
        className="group grid overflow-hidden rounded-3xl bg-navy text-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl md:grid-cols-[1.05fr_1fr]"
      >
        <div className="relative flex flex-col items-start gap-3 px-6 py-6 sm:px-8 md:gap-5 md:px-12 md:py-12">
          <span className="-skew-x-12 bg-pink px-6 py-1.5">
            <span className="block skew-x-12 text-lg font-black uppercase italic tracking-[0.32em] text-sun">Trofa</span>
          </span>
          <p className="font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Opiniões
            <span className="block text-sun">liberais</span>
          </p>
          <p className="max-w-md text-lg font-bold leading-snug sm:text-xl md:text-2xl">
            Os artigos dos membros da IL Trofa.
          </p>
          <p className="max-w-md text-sm text-white/80 sm:text-base">
            <span className="font-bold text-sun">Mais recente:</span> {recente.titulo}
          </p>
          <span className="mt-auto rounded-full bg-sun px-6 py-3 font-bold text-navy transition group-hover:bg-white">Ler os artigos →</span>
        </div>

        <div className="relative order-first flex items-center justify-center bg-[#0a4fa0] px-4 py-6 md:order-none md:py-12">
          <ul className={muitos ? "grid grid-cols-4 items-start justify-items-center gap-x-3 gap-y-4 sm:gap-x-6 md:grid-cols-2 md:gap-x-8 md:gap-y-6 lg:gap-x-12" : "flex flex-wrap items-start justify-center gap-3 sm:gap-6 md:gap-4 lg:gap-6 xl:gap-8"}>
            {autores.map((a) => {
              const foto = FOTOS_AUTORES[a.nome];
              return (
                <li key={a.slug} className={`flex flex-col items-center gap-2 text-center ${muitos ? "w-16 sm:w-24 md:w-24 lg:w-32 xl:w-36" : "w-20 sm:w-28 md:w-24 lg:w-32 xl:w-36"}`}>
                  {foto ? (
                    <Image src={foto} alt={a.nome} width={160} height={160} sizes="(min-width: 1024px) 144px, (min-width: 640px) 112px, 80px" className={`rounded-full ring-4 ring-white/40 ${cara}`} />
                  ) : (
                    <span aria-hidden className={`grid place-items-center rounded-full bg-[#009de0] text-3xl font-bold ring-4 ring-white/40 ${cara}`}>
                      {iniciais(a.nome)}
                    </span>
                  )}
                  <span className="text-xs font-bold leading-tight sm:text-base">{a.nome}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Link>
    </section>
  );
}
