"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import ItemCard from "@/components/ItemCard";
import { FOTOS_AUTORES, TEMAS, autorDe, slugAutor, type Item, type Tema } from "@/lib/imprensa";

// Lista dos artigos de opinião com botões discretos por tema e, por baixo, as caras dos autores. O tema e o autor
// escolhidos vão no endereço (/imprensa/artigos?tema=impostos&autor=diamantino-costa) para se poder partilhar a
// lista já filtrada. Os dois filtros juntam-se.
export default function FiltroTemas({ lista }: { lista: Item[] }) {
  const params = useSearchParams();
  const inicial = params.get("tema") as Tema | null;
  const [tema, setTema] = useState<Tema | null>(inicial && inicial in TEMAS ? inicial : null);

  // Autores por número de artigos (empate: nome).
  const porAutor = new Map<string, number>();
  for (const i of lista) {
    const a = autorDe(i);
    if (a) porAutor.set(a, (porAutor.get(a) ?? 0) + 1);
  }
  const autores = [...porAutor.entries()].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0], "pt")).map(([nome, n]) => ({ nome, n, slug: slugAutor(nome) }));
  const autorInicial = params.get("autor");
  const [autor, setAutor] = useState<string | null>(autores.find((a) => a.slug === autorInicial)?.nome ?? null);

  const doAutor = autor ? lista.filter((i) => autorDe(i) === autor) : lista;
  const contagem = (t: Tema) => doAutor.filter((i) => i.temas?.includes(t)).length;
  const temas = (Object.keys(TEMAS) as Tema[]).filter((t) => contagem(t) > 0 || t === tema);
  const visiveis = tema ? doAutor.filter((i) => i.temas?.includes(tema)) : doAutor;

  const mudarEndereco = (chave: string, valor: string | null) => {
    const url = new URL(window.location.href);
    if (valor) url.searchParams.set(chave, valor);
    else url.searchParams.delete(chave);
    window.history.replaceState(null, "", url);
  };
  const escolher = (t: Tema | null) => {
    setTema(t);
    mudarEndereco("tema", t);
  };
  const escolherAutor = (nome: string | null) => {
    setAutor(nome);
    mudarEndereco("autor", nome ? slugAutor(nome) : null);
  };

  const botao = (ativo: boolean) =>
    `rounded-full px-3 py-1.5 text-sm font-bold transition ${
      ativo ? "bg-navy text-white" : "bg-mist text-navy hover:bg-navy/10"
    }`;
  const iniciais = (nome: string) => nome.split(" ").filter(Boolean).map((p) => p[0]).slice(0, 2).join("");

  return (
    <>
      <div role="group" aria-label="Filtrar por tema" className="mb-5 flex flex-wrap gap-2">
        <button type="button" onClick={() => escolher(null)} aria-pressed={!tema} className={botao(!tema)}>
          Todos ({doAutor.length})
        </button>
        {temas.map((t) => (
          <button key={t} type="button" onClick={() => escolher(t)} aria-pressed={tema === t} className={botao(tema === t)}>
            {TEMAS[t]} ({contagem(t)})
          </button>
        ))}
      </div>
      {autores.length > 1 && (
        <div role="group" aria-label="Filtrar por autor" className="mb-10 flex flex-wrap items-center gap-3 border-t border-navy/10 pt-5">
          <span className="mr-1 w-full text-sm font-bold uppercase tracking-[0.2em] text-ink/60 sm:w-auto">Autores</span>
          {autores.map((a) => {
            const ativo = autor === a.nome;
            const foto = FOTOS_AUTORES[a.nome];
            return (
              <button
                key={a.slug}
                type="button"
                onClick={() => escolherAutor(ativo ? null : a.nome)}
                aria-pressed={ativo}
                className={`flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-bold transition ${
                  ativo ? "bg-navy text-white" : "bg-mist text-navy hover:bg-navy/10"
                }`}
              >
                {foto ? (
                  <Image src={foto} alt="" width={44} height={44} className={`h-11 w-11 rounded-full ring-2 ${ativo ? "ring-sun" : "ring-white"}`} />
                ) : (
                  <span aria-hidden className="grid h-11 w-11 place-items-center rounded-full bg-[#009de0] text-base text-white ring-2 ring-white">{iniciais(a.nome)}</span>
                )}
                {a.nome} ({a.n})
              </button>
            );
          })}
          {autor && (
            <button type="button" onClick={() => escolherAutor(null)} className="py-2 text-sm font-bold text-cyan-dark hover:underline">
              Ver todos os autores
            </button>
          )}
        </div>
      )}
      {visiveis.length ? (
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visiveis.map((item) => (
            <li key={item.href}>
              <ItemCard item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl bg-mist p-6 font-bold text-ink/70">
          Sem artigos de {autor} sobre {tema ? TEMAS[tema] : "este tema"}.{" "}
          <button type="button" onClick={() => escolher(null)} className="text-cyan-dark hover:underline">
            Ver todos os temas
          </button>
        </p>
      )}
    </>
  );
}
