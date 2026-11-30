import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PartilharBotao from "@/components/PartilharBotao";
import { Figura, MostrarBloco } from "@/components/PaginaComemoracao";
import { comemoracoes, preencher, valoresDe, type Comemoracao } from "@/lib/comemoracoes";
import { MESES, type DataAnual } from "@/lib/datasAnuais";
import { momentosIL, PAGINA_HISTORIA, type Momento } from "@/lib/historiaIL";
import { historiaNucleo, type EntradaNucleo } from "@/lib/nucleo";

// As datas da Iniciativa Liberal e da IL Trofa numa página só, ano a ano (como as festas, mas por ordem da história).
// As três grandes (fundação, Parlamento, núcleo) têm banner e o texto todo (lib/comemoracoes.ts); as eleições e as
// convenções são mais curtas (lib/historiaIL.ts). Os títulos dizem o que aconteceu, sem "X anos" (a página vai por
// anos); os anos que faltam no texto mudam sozinhos: a página volta a ser gerada de hora a hora.
export const revalidate = 3600;

const DESCRICAO = "A Iniciativa Liberal e a IL Trofa, ano a ano: a fundação do partido, as convenções, as eleições e o núcleo da Trofa.";

export const metadata: Metadata = {
  title: "A nossa história — Iniciativa Liberal Trofa",
  description: DESCRICAO,
  openGraph: { title: "A nossa história", description: DESCRICAO, images: ["/images/datas/aniversario-il-9-anos.webp"] },
};

type Item = { id: string; data: DataAnual } & ({ c: Comemoracao; e?: undefined } | { e: Momento; c?: undefined });

const ordem = (d: DataAnual) => (d.desde ?? 0) * 10000 + (d.dia?.[0] ?? 0) * 100 + (d.dia?.[1] ?? 0);
const dataPorExtenso = (d: DataAnual) => (d.dia ? `${d.dia[1]} de ${MESES[d.dia[0] - 1]} de ${d.desde}` : String(d.desde));

// Um ponto na linha do tempo, à esquerda de cada data.
function Ponto({ cor }: { cor: string }) {
  return <span aria-hidden className={`absolute top-7 -left-[2.125rem] h-4 w-4 rounded-full ring-4 ring-white sm:-left-[2.625rem] ${cor}`} />;
}

// Por cima do título: a data e o tipo do momento.
function Cabeca({ data, tipo }: { data: string; tipo: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-widest">
      <span className="text-pink">{data}</span>
      <span className="rounded-full bg-navy/10 px-2.5 py-0.5 tracking-wider text-navy">{tipo}</span>
    </p>
  );
}

function Grande({ id, c }: { id: string; c: Comemoracao }) {
  const v = valoresDe(c);
  const titulo = c.naHistoria ?? preencher(c.titulo, v);
  const fotoNoTexto = c.blocos.some((b) => typeof b === "object" && "imagem" in b && b.imagem.src === c.imagem.src);
  return (
    <article id={id} className="relative scroll-mt-28 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-navy/10 sm:p-8">
      <Ponto cor="bg-pink" />
      <Cabeca data={dataPorExtenso(c.data)} tipo={`Aniversário · ${c.data.dia![1]} de ${MESES[c.data.dia![0] - 1]}`} />
      <h3 className="font-display mt-2 text-3xl font-bold leading-tight text-navy md:text-4xl">{titulo}</h3>
      <p className="mt-2 text-ink/70">{preencher(c.subtitulo, v)}</p>
      <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/85">
        <p className="font-display text-xl font-bold leading-snug text-navy md:text-2xl">{preencher(c.abertura, v)}</p>
        {!fotoNoTexto && <Figura img={c.imagem} />}
        {/* Os marcos do núcleo não entram aqui: nesta página, a história do núcleo segue logo abaixo, desenrolada. */}
        {c.blocos.map((b, i) => (typeof b === "object" && "marcos" in b ? null : <MostrarBloco key={i} b={b} v={v} />))}
        {c.fecho && <p className="font-display text-2xl font-bold text-pink">{preencher(c.fecho, v)}</p>}
      </div>
      <div className="mt-6">
        <PartilharBotao titulo={preencher(c.titulo, v)} texto={preencher(c.partilhar, v)} endereco={`${PAGINA_HISTORIA}#${id}`} rotulo="Partilhar esta data" />
      </div>
    </article>
  );
}

function Pequena({ id, e }: { id: string; e: Momento }) {
  return (
    <article id={id} className="relative scroll-mt-28 rounded-2xl bg-mist p-6">
      <Ponto cor="bg-navy" />
      <Cabeca data={e.quando ?? dataPorExtenso(e.data)} tipo={e.tipo} />
      <h3 className="font-display mt-2 text-2xl font-bold text-navy">{e.titulo}</h3>
      <div className={e.foto ? "mt-4 grid gap-5 sm:grid-cols-[1fr_14rem] sm:items-start" : "mt-3"}>
        <div className="space-y-3 leading-relaxed text-ink/85">
          {e.texto.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        {e.foto && <Figura img={e.foto.img} legenda={e.foto.legenda} pequena />}
      </div>
      {e.link && (
        <p className="mt-3">
          <Link href={e.link.href} className="font-bold text-cyan-dark hover:underline">
            {e.link.texto}
          </Link>
        </p>
      )}
    </article>
  );
}

// Uma entrada da história do núcleo (lib/nucleo.ts): texto, foto e as ligações para a notícia e para a página.
function DoNucleo({ e }: { e: Exclude<EntradaNucleo, { id: "nucleo" }> }) {
  return (
    <article id={e.id} className="relative scroll-mt-28 rounded-2xl bg-mist p-6">
      <Ponto cor="bg-navy" />
      <Cabeca data={e.quando ?? String(e.ano)} tipo="IL Trofa" />
      <h4 className="font-display mt-2 text-2xl font-bold text-navy">{e.titulo}</h4>
      <div className={e.foto ? "mt-4 grid gap-5 sm:grid-cols-[1fr_14rem] sm:items-start" : "mt-3"}>
        <div className="space-y-3 leading-relaxed text-ink/85">
          {e.texto.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {(e.noticia || e.link) && (
            <p className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
              {e.link && (
                <Link href={e.link.href} className="font-bold text-cyan-dark hover:underline">
                  {e.link.texto}
                </Link>
              )}
              {e.noticia && (
                <a href={e.noticia.href} target="_blank" rel="noopener noreferrer" className="font-bold text-cyan-dark hover:underline">
                  Notícia: {e.noticia.texto} ↗
                </a>
              )}
            </p>
          )}
        </div>
        {e.foto && (
          <Image
            src={e.foto.src}
            width={e.foto.w}
            height={e.foto.h}
            alt={e.foto.alt}
            sizes="(min-width: 640px) 14rem, 100vw"
            className="w-full rounded-xl object-cover sm:max-h-72"
          />
        )}
      </div>
    </article>
  );
}

export default function ANossaHistoria() {
  const itens: Item[] = [
    ...comemoracoes
      .filter((c) => c.data.slug.startsWith(`${PAGINA_HISTORIA}#`))
      .map((c) => ({ id: c.data.slug.split("#")[1], data: c.data, c })),
    ...momentosIL.map((e) => ({ id: e.id, data: e.data, e })),
  ].sort((a, b) => ordem(a.data) - ordem(b.data));
  // A história do partido e a do núcleo em duas partes, para não se misturarem (pedido do Ivo, 30/11/2026). O núcleo
  // tem a sua própria lista (lib/nucleo.ts), com o aniversário (a comemoração "#nucleo") no seu lugar.
  const doNucleo = (i: Item) => !!i.c && i.c.data.slug.endsWith("#nucleo");
  const partido = itens.filter((i) => !doNucleo(i));
  const aniversarioNucleo = itens.find(doNucleo);
  const anos = [...new Set(partido.map((i) => i.data.desde ?? 0))];
  const anosTrofa = [...new Set(historiaNucleo.map((e) => e.ano))];

  // Uma linha do tempo, ano a ano. O prefixo separa as âncoras dos anos das duas partes (#ano-2022 e #trofa-2022).
  const linha = (lista: Item[], anosLista: number[], prefixo: string) =>
    anosLista.map((ano) => (
      <section key={ano} id={`${prefixo}-${ano}`} aria-labelledby={`titulo-${prefixo}-${ano}`} className="mx-auto max-w-3xl scroll-mt-24 px-4 pt-12 sm:px-6">
        <h3 id={`titulo-${prefixo}-${ano}`} className="font-display text-5xl font-bold text-navy">
          {ano}
        </h3>
        <div className="mt-6 space-y-6 border-l-4 border-navy/15 pl-6 sm:pl-8">
          {lista
            .filter((i) => (i.data.desde ?? 0) === ano)
            .map((i) => (i.c ? <Grande key={i.id} id={i.id} c={i.c} /> : <Pequena key={i.id} id={i.id} e={i.e} />))}
        </div>
      </section>
    ));

  return (
    <>
      <PageHero eyebrow="Iniciativa Liberal e IL Trofa" title="A nossa história">
        <p>As datas que nos trouxeram até aqui, ano a ano.</p>
      </PageHero>

      <div aria-hidden className="grid h-3 grid-cols-3">
        <div className="bg-cyan" />
        <div className="bg-sun" />
        <div className="bg-pink" />
      </div>

      <nav aria-label="Partes da história" className="mx-auto grid max-w-3xl gap-3 px-4 pt-10 sm:grid-cols-2 sm:px-6">
        <a href="#partido" className="rounded-2xl bg-mist px-5 py-4 transition hover:bg-navy hover:text-white">
          <span className="block text-xs font-bold uppercase tracking-widest text-pink">Desde 2016</span>
          <span className="font-display mt-1 block text-xl font-bold">A Iniciativa Liberal ↓</span>
        </a>
        <a href="#trofa" className="rounded-2xl bg-mist px-5 py-4 transition hover:bg-navy hover:text-white">
          <span className="block text-xs font-bold uppercase tracking-widest text-pink">Desde 2021</span>
          <span className="font-display mt-1 block text-xl font-bold">A IL na Trofa ↓</span>
        </a>
      </nav>

      <section id="partido" aria-labelledby="titulo-partido" className="mx-auto max-w-3xl scroll-mt-24 px-4 pt-14 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-pink">O partido</p>
        <h2 id="titulo-partido" className="font-display mt-2 text-4xl font-bold text-navy md:text-5xl">
          A Iniciativa Liberal
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-ink/85">
          Em 2016 era uma associação de cidadãos. Hoje, a Iniciativa Liberal tem nove deputados na Assembleia da
          República, dois eurodeputados e núcleos por todo o país.
        </p>
        <nav aria-label="Anos" className="mt-6 flex flex-wrap gap-2">
          {anos.map((ano) => (
            <a
              key={ano}
              href={`#ano-${ano}`}
              className="rounded-full bg-mist px-4 py-2 font-bold text-navy transition hover:bg-navy hover:text-white"
            >
              {ano}
            </a>
          ))}
        </nav>
      </section>

      {linha(partido, anos, "ano")}

      <section id="trofa" aria-labelledby="titulo-trofa" className="mt-16 scroll-mt-24 border-t-4 border-navy/10">
        <div className="mx-auto max-w-3xl px-4 pt-14 sm:px-6">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-pink">O núcleo</p>
          <h2 id="titulo-trofa" className="font-display mt-2 text-4xl font-bold text-navy md:text-5xl">
            A IL na Trofa
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/85">
            O núcleo da Trofa nasceu em 2022 e foi a votos pela primeira vez nas autárquicas de 2025.
          </p>
        </div>
        {anosTrofa.map((ano) => (
          <section key={ano} id={`trofa-${ano}`} aria-labelledby={`titulo-trofa-${ano}`} className="mx-auto max-w-3xl scroll-mt-24 px-4 pt-12 sm:px-6">
            <h3 id={`titulo-trofa-${ano}`} className="font-display text-5xl font-bold text-navy">
              {ano}
            </h3>
            <div className="mt-6 space-y-6 border-l-4 border-navy/15 pl-6 sm:pl-8">
              {historiaNucleo
                .filter((e) => e.ano === ano)
                .map((e) =>
                  "titulo" in e ? (
                    <DoNucleo key={e.id} e={e} />
                  ) : (
                    aniversarioNucleo?.c && <Grande key={e.id} id={aniversarioNucleo.id} c={aniversarioNucleo.c} />
                  ),
                )}
            </div>
          </section>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <PartilharBotao titulo="A nossa história" texto="A Iniciativa Liberal e a IL Trofa, ano a ano." />
      </section>

      <section className="bg-navy py-12 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="font-display text-2xl font-bold md:text-3xl">A próxima página escreve-se contigo.</p>
          <Link
            href="/participa?t=membro"
            className="mt-6 inline-block rounded-full bg-sun px-7 py-3 font-bold text-navy transition hover:bg-white"
          >
            Junta-te a nós →
          </Link>
          <p className="mt-6 text-sm text-white/90">
            <Link href="/datas" className="font-bold underline hover:text-sun">
              Outras datas que celebramos
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
