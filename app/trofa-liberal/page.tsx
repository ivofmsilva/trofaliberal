import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Marcos from "@/components/Marcos";
import PageHero from "@/components/PageHero";
import RostosLiberais from "@/components/RostosLiberais";
import { gcl, mesa, plenario2026, type Membro } from "@/lib/equipa";
import { marcos } from "@/lib/nucleo";
import { rostos } from "@/lib/rostos";

export const metadata: Metadata = {
  title: "Quem Somos — Iniciativa Liberal Trofa",
  description: "Quem somos: o núcleo da Iniciativa Liberal na Trofa, a equipa, a história desde 2022 e os Rostos Liberais Trofenses.",
};

function iniciais(nome: string) {
  const p = nome.split(" ").filter((x) => x.length > 2);
  return `${p[0]?.[0] ?? ""}${p[p.length - 1]?.[0] ?? ""}`;
}

function Pessoa({ m }: { m: Membro }) {
  return (
    <li className="flex flex-col items-center rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-navy/10 sm:p-6">
      {m.foto ? (
        <Image src={m.foto} alt={m.nome} width={228} height={228} className="h-24 w-24 rounded-full sm:h-36 sm:w-36" />
      ) : (
        <div
          aria-hidden
          className="font-display flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-navy text-3xl font-bold text-white sm:h-36 sm:w-36 sm:text-4xl"
        >
          {iniciais(m.nome)}
        </div>
      )}
      <p className="font-display mt-3 text-base font-bold leading-tight text-navy sm:mt-4 sm:text-lg">{m.nome}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-widest text-pink">{m.cargo}</p>
    </li>
  );
}

const mandatos = [
  {
    periodo: "2024 – 2026",
    foto: { src: "/images/geral/grupo-bandeira.png", alt: "Plenário de 2024 da IL Trofa, com a bandeira do concelho", w: 732, h: 578 },
    coordenador: "Ivo Silva",
    mesa: "Afonso Couto",
    texto:
      "Eleito no Plenário Territorial realizado a 7 de setembro de 2024, no auditório da Junta de Freguesia de Bougado (Polo de Santiago).",
  },
  {
    periodo: "2022 – 2024",
    foto: { src: "/images/geral/plenario-fundador-2022.jpg", alt: "Plenário fundador do núcleo da IL Trofa, em 2022", w: 1440, h: 968 },
    coordenador: "José Pedro Reis",
    mesa: "Ivo Silva",
    texto:
      "O Plenário fundador ocorreu a 25 de junho de 2022, no auditório da Junta de Freguesia do Coronado (Polo de São Romão), com a presença de Rui Rocha, então deputado e mais tarde presidente da IL. Foi eleito o primeiro grupo de coordenação do núcleo.",
  },
];


export default function Sobre() {
  const { realizado, local, data } = plenario2026;
  return (
    <>
      <PageHero
        eyebrow="Sobre a IL Trofa"
        title="Um caminho liberal para a Trofa"
        image={{ src: "/images/geral/grupo-mar-corte.jpeg", alt: "Membros da IL Trofa junto ao mar", w: 575, h: 304 }}
      >
        A IL Trofa existe para defender um concelho onde cada trofense possa viver com mais
        liberdade e oportunidades.
      </PageHero>

      <section id="sobre" className="mx-auto grid max-w-7xl scroll-mt-24 gap-12 px-4 py-20 sm:px-6 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold text-navy md:text-4xl">
            Somos um Grupo de Cidadãos com Iniciativa!
          </h2>
          {/* Foto da rua na campanha de 2025 (pedido do Ivo, 3/12/2026: mostra que somos muitos). Recortada da 4.ª imagem
              da publicação do 4.º aniversário no Instagram (DaBM8mWiAwO). O marco de 2025 fica com a sua foto (decisão do Ivo). */}
          <figure className="mt-8">
            <Image
              src="/images/geral/campanha-2025-rua.webp"
              alt="Diamantino Costa, candidato à Câmara, e Ivo Silva com liberais trofenses e bandeiras da Iniciativa Liberal na rua, na campanha das autárquicas de 2025"
              width={1322}
              height={524}
              sizes="(min-width: 1280px) 592px, (min-width: 768px) 46vw, 100vw"
              className="w-full rounded-2xl shadow-lg"
            />
            <figcaption className="mt-2 text-sm text-ink/70">Na rua, na campanha das autárquicas de 2025.</figcaption>
          </figure>
        </div>
        <div className="space-y-5 text-lg text-ink/85">
          <p>
            Acreditamos que a Trofa tem potencial para ser um dos concelhos mais prósperos e
            inovadores de Portugal. Para isso precisamos de inovar na Câmara, cortar na burocracia, ter
            menos impostos e mais confiança nas pessoas e nas empresas que aqui vivem e trabalham.
          </p>
          <p>
            Não somos um partido como os outros. Não prometemos tudo a todos. Prometemos apenas
            defender a liberdade em todas as suas vertentes, porque acreditamos que são as
            pessoas, não os políticos, que devem decidir o seu futuro.
          </p>
        </div>
      </section>

      {/* Colagem do 4.º aniversário (Instagram, junho de 2026): as 5 imagens da publicação juntas numa faixa.
          No computador vê-se inteira; no telemóvel desliza-se para o lado. */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:thin] sm:mx-0 sm:px-0">
          <a
            href="https://www.instagram.com/p/DaBM8mWiAwO/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-max overflow-hidden rounded-2xl ring-2 ring-transparent transition hover:ring-pink md:w-full"
          >
            <Image
              src="/images/geral/aniversario-4-anos-faixa.webp"
              alt="Colagem do 4.º aniversário da Iniciativa Liberal Trofa, 2022–2026: ações de rua, plenários, convenções, entrevistas e encontros do núcleo. Por uma Trofa mais liberal. Obrigado!"
              width={3200}
              height={800}
              sizes="(min-width: 768px) 1216px, 1000px"
              className="h-64 w-auto max-w-none md:h-auto md:w-full"
            />
          </a>
        </div>
        <p className="mt-2 text-sm text-ink/70 md:hidden">Desliza para o lado para ver tudo →</p>
      </section>

      <section id="equipa" className="scroll-mt-24 bg-mist py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-dark">Mandato 2026 – 2028</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy md:text-4xl">Grupo de Coordenação Local</h2>
          <p className="mt-3 max-w-2xl text-ink/75">
            O Grupo de Coordenação Local do Núcleo Territorial da Trofa dinamiza a atividade política
            do núcleo, organiza iniciativas e promove a participação dos membros.
          </p>
          <p className="mt-4 inline-block rounded-full bg-sun px-4 py-1 text-sm font-bold text-navy">
            {realizado
              ? `Eleito no plenário eletivo de ${data}, na freguesia do ${local}`
              : `Lista a submeter ao plenário eletivo, no ${local}`}
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {gcl.map((m) => (
              <Pessoa key={m.nome} m={m} />
            ))}
          </ul>

          <h3 className="font-display mt-16 text-2xl font-bold text-navy md:text-3xl">Mesa do Plenário</h3>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {mesa.map((m) => (
              <Pessoa key={m.nome} m={m} />
            ))}
          </ul>

          <h3 className="font-display mt-16 text-2xl font-bold text-navy md:text-3xl">Mandatos anteriores</h3>
          <ol className="mt-6 space-y-4">
            {mandatos.map((m) => (
              <li key={m.periodo}>
                <details className="group overflow-hidden rounded-2xl bg-navy text-white">
                  <summary className="flex cursor-pointer list-none items-center gap-5 p-6 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-3xl font-bold text-sun">{m.periodo}</span>
                    <span className="flex-1 text-sm">
                      <span className="block">
                        <span className="text-white/70">Coordenação:</span> {m.coordenador}
                      </span>
                      <span className="block">
                        <span className="text-white/70">Mesa do Plenário:</span> {m.mesa}
                      </span>
                    </span>
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className="h-7 w-7 shrink-0 fill-none stroke-sun stroke-[3] transition-transform group-open:rotate-180"
                    >
                      <path d="M5 9l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="sr-only">Mostrar ou esconder detalhes</span>
                  </summary>
                  <div className="grid gap-6 border-t border-white/10 p-6 md:grid-cols-[1fr_1fr]">
                    <p className="text-white/85">{m.texto}</p>
                    <Image
                      src={m.foto.src}
                      alt={m.foto.alt}
                      width={m.foto.w}
                      height={m.foto.h}
                      sizes="(min-width: 768px) 520px, 100vw"
                      className="w-full rounded-xl object-cover"
                    />
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="juventude" className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-dark">Conselho Municipal da Juventude</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-navy md:text-4xl">A tua voz na juventude trofense</h2>
          <div className="mt-5 space-y-4 text-lg text-ink/85">
            <p>
              O Conselho Municipal da Juventude (CMJ) da Trofa iniciou um novo mandato a 7 de fevereiro
              de 2026, contando pela primeira vez com representação da Iniciativa Liberal, através de
              Duarte Pinheiro (membro efetivo) e Afonso Couto (suplente). Alinhado com a proposta do programa autárquico liberal, o
              executivo expandiu o Conselho, reforçando a voz dos jovens trofenses.
            </p>
            <p>
              Duarte Pinheiro foi ainda escolhido como um dos dois representantes do CMJ da Trofa no
              Grupo Estratégico Metropolitano da Juventude (GEMJ) da Área Metropolitana do Porto.
            </p>
            <p className="font-display text-xl font-bold text-navy">
              A Iniciativa Liberal será uma voz ativa, construtiva e sem medo de propor o que é melhor
              para os jovens trofenses.
            </p>
          </div>
        </div>
        <Image
          src="/images/geral/juventude-cmj.jpg"
          alt="Duarte Pinheiro e Afonso Couto no Conselho Municipal da Juventude"
          width={1438}
          height={920}
          sizes="(min-width: 768px) 560px, 100vw"
          className="w-full rounded-2xl object-cover shadow-lg"
        />
      </section>

      <section id="historia" className="scroll-mt-24 bg-navy py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-sun">A nossa história</p>
          <h2 className="font-display mt-3 text-4xl font-bold md:text-5xl">Marcos do núcleo</h2>
          <Marcos marcos={marcos} />
        </div>
      </section>

      <section id="rostos" className="mx-auto max-w-6xl scroll-mt-24 px-4 pt-20 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-dark">Os nossos membros</p>
        <h2 className="font-display mt-3 text-3xl font-bold text-navy md:text-4xl">Rostos Liberais Trofenses</h2>
        <div className="mt-10">
          <RostosLiberais rostos={rostos} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <figure className="grid overflow-hidden rounded-3xl bg-cyan shadow-xl md:grid-cols-[0.8fr_1.2fr]">
          <Image
            src="/images/geral/pessoa-retrato.webp"
            alt="Retrato de Fernando Pessoa, de chapéu, em tons de azul"
            width={900}
            height={1074}
            sizes="(min-width: 768px) 440px, 100vw"
            className="h-72 w-full object-cover object-[50%_25%] sm:h-96 md:h-full"
          />
          <div className="flex flex-col justify-center p-8 text-white sm:p-10 md:p-12">
            <span aria-hidden className="font-display text-7xl font-black leading-none text-sun">“</span>
            <blockquote className="font-display -mt-4 text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
              O <span className="text-pink">liberalismo</span> é a doutrina que mantém que o indivíduo tem o direito
              de pensar o que quiser, de exprimir o que pensa como quiser, e de pôr em prática o que pensa como
              quiser, desde que essa expressão ou essa prática não infrinja diretamente a igual liberdade de
              qualquer outro indivíduo.”
            </blockquote>
            <figcaption className="mt-6 self-end text-right">
              <span className="font-display block text-xl font-bold">Fernando Pessoa</span>
              <span className="mt-1 block h-1 w-16 ml-auto bg-sun" />
            </figcaption>
          </div>
        </figure>
      </section>

      <section className="bg-navy py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <h2 className="font-display text-3xl font-bold">Queres fazer parte desta equipa?</h2>
          <Link href="/participa?t=membro" className="inline-block rounded-full bg-pink px-8 py-3 font-bold text-white transition hover:bg-sun hover:text-navy">
            Faz-te membro
          </Link>
        </div>
      </section>
    </>
  );
}
