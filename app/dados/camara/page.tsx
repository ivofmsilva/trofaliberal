import type { Metadata } from "next";
import Link from "next/link";
import ComoVotam from "@/components/dados/ComoVotam";
import ComposicaoCamara from "@/components/dados/ComposicaoCamara";
import DocumentosPorAno from "@/components/dados/DocumentosPorAno";
import SeparadoresDocumentos from "@/components/dados/SeparadoresDocumentos";
import Votacoes from "@/components/dados/Votacoes";
import { camara } from "@/lib/dados/autarquia";
import { itensTransparencia, verificadoEm, type Estado } from "@/lib/dados/transparenciaCamara";

const ROTULO_ESTADO: Record<Estado, string> = { sim: "Sim", nao: "Não", "nao-encontrado": "Não encontrado" };

export const metadata: Metadata = {
  title: "Câmara Municipal",
  description: "Deliberações e atas das reuniões da Câmara Municipal da Trofa, desde 2017.",
};

export default function Camara() {
  const atas = camara.filter((d) => d.tipo === "camara-ata");
  const deliberacoes = camara.filter((d) => d.tipo === "camara-deliberacoes");
  return (
    <>
      <section className="topo-escuro">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-apagado">Autarquia</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-tinta md:text-5xl">Câmara Municipal</h1>
          <p className="mt-4 max-w-2xl text-lg text-texto">
            O executivo do município: quem faz parte da Câmara, o que faz, como vota e as deliberações e atas das reuniões, tal como a Câmara as publica.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[
              ["composicao", "Composição"],
              ["como-votam", "Como votam"],
              ["votacoes", "Deliberações"],
              ["transparencia", "Transparência"],
              ["documentos", "Documentos"],
            ].map(([id, nome]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-block rounded-full border border-linha bg-fundo px-4 py-2 text-sm font-medium text-texto transition hover:border-tinta hover:text-tinta">
                  {nome}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="composicao" className="scroll-mt-6 border-b border-linha">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-tinta">Composição e funções</h2>
          <ComposicaoCamara />
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <section id="como-votam" className="scroll-mt-6 border-b border-linha py-12">
          <h2 className="text-2xl font-bold tracking-tight text-tinta">Como votam</h2>
          <p className="mt-2 mb-6 max-w-2xl text-texto">Quantas decisões são tomadas por unanimidade e, nas que não são, como votou cada lista. Contagem feita a partir das deliberações publicadas.</p>
          <ComoVotam corpo="camara" />
        </section>
        <section id="votacoes" className="scroll-mt-6 border-b border-linha py-12">
          <h2 className="text-2xl font-bold tracking-tight text-tinta">Deliberações</h2>
          <p className="mt-2 mb-6 max-w-2xl text-texto">
            Cada ponto decidido nas reuniões, ponto a ponto, lido das deliberações que a Câmara publica. O texto original
            e o PDF estão sempre à mão.
          </p>
          <Votacoes ficheiro="camara-votos" sessao="reunião" />
          <p className="mt-6 max-w-2xl text-sm text-apagado">
            A Câmara indica quais as listas que votaram a favor, contra ou se abstiveram, mas não diz quantos votos deu
            cada uma; por isso mostramos o total e as listas. 34 dos 221 documentos (2017 a 2019 e alguns dos anos
            seguintes) são digitalizações: foram lidos por reconhecimento automático de texto, que falha em alguns pontos,
            e esses ficam marcados como “não legível”. Confere sempre com o PDF original. No mandato atual as listas são Unidos
            pela Trofa (PSD e CDS-PP), Trofa em Primeiro (PS, PAN e Livre) e TDT (A Trofa é de Todos).
          </p>
        </section>

        <section id="transparencia" className="scroll-mt-6 border-b border-linha py-12">
          <h2 className="text-2xl font-bold tracking-tight text-tinta">Transparência</h2>
          <p className="mt-2 mb-6 max-w-2xl text-texto">
            O que a Câmara publica sobre a prevenção da corrupção, a transmissão das reuniões e os dados abertos. Verificado
            a {new Date(verificadoEm).toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" })}.
          </p>
          <ul className="divide-y divide-linha rounded-2xl border border-linha">
            {itensTransparencia.map((i) => (
              <li key={i.titulo} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:gap-6">
                <span
                  className={`inline-block w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-semibold sm:w-32 sm:text-center ${
                    i.estado === "sim" ? "border-tinta bg-tinta text-fundo" : "border-linha bg-fundo text-texto"
                  }`}
                >
                  {ROTULO_ESTADO[i.estado]}
                </span>
                <div>
                  <p className="font-semibold text-tinta">{i.titulo}</p>
                  <p className="mt-1 text-texto">{i.texto}</p>
                  {i.ligacao && (
                    <a href={i.ligacao.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm text-apagado underline underline-offset-2 hover:text-tinta">
                      {i.ligacao.nome} ↗
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/dados#transparencia" className="font-medium text-tinta underline underline-offset-2">
              Ver os indicadores de transparência (ajustes diretos e dias até publicar os contratos) →
            </Link>
          </p>
        </section>

        <section id="documentos" className="scroll-mt-6 py-12">
          <h2 className="text-2xl font-bold tracking-tight text-tinta">Documentos das reuniões</h2>
          <p className="mt-2 mb-6 max-w-2xl text-texto">
            Os PDF das reuniões, tal como a Câmara os publica, por ano. Escolhe o tipo de documento.
          </p>
          <p className="-mt-3 mb-6">
            <Link href="/dados/atas" className="font-medium text-tinta underline underline-offset-2">
              Procurar um assunto em todas as atas →
            </Link>
          </p>
          <SeparadoresDocumentos
            paineis={[
              {
                id: "deliberacoes",
                titulo: "Deliberações",
                n: deliberacoes.length,
                conteudo: (
                  <>
                    <p className="mb-4 text-texto">O que foi decidido em cada reunião (é destes documentos que vêm as deliberações acima).</p>
                    <DocumentosPorAno docs={deliberacoes} nomeTipo="Deliberações" />
                    <p className="mt-4 text-sm text-apagado">
                      Fonte:{" "}
                      <a href="https://mun-trofa.pt/menu/108/deliberacoes" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-tinta">
                        mun-trofa.pt, Deliberações das reuniões de Câmara ↗
                      </a>
                      . A data da reunião é a que vem no nome de cada ficheiro.
                    </p>
                  </>
                ),
              },
              {
                id: "atas",
                titulo: "Atas",
                n: atas.length,
                conteudo: (
                  <>
                    <p className="mb-4 text-texto">O registo completo de cada reunião.</p>
                    <DocumentosPorAno docs={atas} nomeTipo="Ata" />
                    <p className="mt-4 text-sm text-apagado">
                      Fonte:{" "}
                      <a href="https://mun-trofa.pt/menu/107/atas" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-tinta">
                        mun-trofa.pt, Atas de reuniões de Câmara ↗
                      </a>
                      . O número da ata e a data da reunião são os que vêm no nome de cada ficheiro. Os ficheiros de 2017 a 2020 não
                      trazem nem um nem outro: aparecem pela ordem em que estão no arquivo do município, que não é o número da ata.
                      Nalguns anos o município pôs na lista das atas o ficheiro das deliberações da reunião; fica assinalado.
                    </p>
                  </>
                ),
              },
            ]}
          />
        </section>
      </div>
    </>
  );
}
