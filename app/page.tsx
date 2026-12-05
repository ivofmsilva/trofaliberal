import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Banner25Novembro from "@/components/Banner25Novembro";
import BannerArtigos from "@/components/BannerArtigos";
import BannerConcelho from "@/components/BannerConcelho";
import BannerCoordenador from "@/components/BannerCoordenador";
import BannerDados from "@/components/BannerDados";
import BannerEducacao from "@/components/BannerEducacao";
import AgendaInicio from "@/components/AgendaInicio";
import CarrosselBanners from "@/components/CarrosselBanners";
import BannerHabitacao from "@/components/BannerHabitacao";
import BannerImpostos from "@/components/BannerImpostos";
import BannerMetro from "@/components/BannerMetro";
import BannerNatal from "@/components/BannerNatal";
import InstagramImage from "@/components/InstagramImage";
import PedirConvite from "@/components/PedirConvite";
import { BannerArtigo, BannerAviso, BannerComemoracao, BannerFesta, BannerMomento } from "@/components/BannerComemoracao";
import { avisosDeHoje } from "@/lib/avisos";
import { comemoracoes } from "@/lib/comemoracoes";
import { ativasPorOrdem, diaDoConcelho, vinteCincoNovembro } from "@/lib/datasAnuais";
import { festas, fotoDasFestas } from "@/lib/festas";
import { comBanner } from "@/lib/historiaIL";
import { artigosNovos } from "@/lib/imprensa";
import { links } from "@/lib/site";
import { ultimasPublicacoes } from "@/lib/publicacoes";

// Partilha da página inicial: a mesma de sempre (as outras páginas partilham-se com o seu título e descrição).
export const metadata: Metadata = {
  openGraph: {
    title: "Iniciativa Liberal Trofa — Trofa Para Cima",
    description: "Uma Trofa com mais liberdade começa aqui!",
    images: ["/images/geral/comunidade-destrave-trofa.jpeg"],
    locale: "pt_PT",
    type: "website",
    siteName: "Iniciativa Liberal Trofa",
  },
};

const principios = [
  {
    titulo: "Liberdade social, política e económica",
    texto: "Defendemos a liberdade de cada pessoa fazer as suas próprias escolhas.",
  },
  {
    titulo: "Igualdade de oportunidades",
    texto: "Um concelho onde o ponto de partida de cada um não decide até onde pode chegar.",
  },
  {
    titulo: "Mais crescimento económico e sociedade civil forte",
    texto:
      "Acreditamos que a livre iniciativa e a concorrência geram prosperidade e inovação para todos. Queremos um concelho que valoriza quem arrisca.",
  },
  {
    titulo: "Combate ao excesso do Estado e à burocracia",
    texto:
      "O Estado deve focar-se nas suas funções essenciais, deixando espaço para a sociedade civil florescer.",
  },
  {
    titulo: "Sustentabilidade e Futuro",
    texto:
      "Melhorar o presente sem condicionar o futuro. Responsabilidade na gestão e na utilização de recursos.",
  },
  {
    titulo: "Menos Impostos",
    texto: "Devolver rendimento às famílias e às empresas que fazem a Trofa crescer.",
  },
];

// Os banners de datas (Dia do Concelho...) entram e saem sozinhos: a página volta a ser gerada de hora a hora.
export const revalidate = 3600;

export default function Home() {
  // Banners de datas (lib/datasAnuais.ts): véspera, dia e dia seguinte, o mais próximo primeiro.
  const datas = ativasPorOrdem([
    { data: diaDoConcelho, titulo: "Dia do Concelho", banner: <BannerConcelho key="concelho" /> },
    { data: vinteCincoNovembro, titulo: "25 de Novembro", banner: <Banner25Novembro key="25-novembro" /> },
    ...comemoracoes.map((c) => ({ data: c.data, titulo: c.data.titulo, banner: <BannerComemoracao key={c.data.slug} c={c} /> })),
    ...comBanner().map((m) => ({ data: m.data, titulo: m.data.titulo, banner: <BannerMomento key={m.id} m={m} /> })),
    ...festas.map((f) => ({ data: f.data, titulo: `Festa: ${f.nome}`, banner: <BannerFesta key={f.id} f={f} imagem={fotoDasFestas} /> })),
  ]);
  // Avisos de um dia só (lib/avisos.ts), antes de tudo.
  const avisos = avisosDeHoje();
  // Artigos de opinião novos (lib/imprensa.ts): no dia em que saem e no seguinte, sempre depois das datas (regra do Ivo, 05/12/2026).
  const novos = artigosNovos();
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0088dc] via-[#0070cb] to-[#0056ae] text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-pink/25 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:gap-12 sm:px-6 sm:py-20 md:py-28 lg:grid-cols-[1.1fr_1fr]">
          <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-white/90">
            Núcleo territorial da Trofa
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-4xl font-bold leading-[1.05] sm:mt-6 sm:text-6xl md:text-7xl">
            Uma Trofa com mais <span className="text-sun">liberdade</span> começa aqui!
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90 sm:mt-8 md:text-xl">
            Um concelho onde cada trofense pode viver de forma livre, com mais oportunidades e futuro.
          </p>
          <p className="font-display mt-4 text-xl font-bold text-sun">
            Somos a energia de que a Trofa precisa!
          </p>
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
            <Link
              href="/participa?t=membro"
              className="rounded-full bg-pink px-8 py-3 font-bold text-white transition hover:bg-navy"
            >
              Faz-te Membro
            </Link>
            <Link
              href="/ideias"
              className="rounded-full border-2 border-white/40 px-8 py-3 font-bold transition hover:border-cyan hover:text-sun"
            >
              Ver as nossas ideias
            </Link>
          </div>
          </div>
          <Image
            src="/images/geral/bandeiras-no-ar.jpeg"
            alt="Liberais trofenses a agitar bandeiras da Iniciativa Liberal"
            width={626}
            height={782}
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 420px, 100vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover object-[50%_30%] shadow-2xl shadow-black/30 ring-4 ring-white/30 lg:mx-auto lg:aspect-auto lg:max-h-[560px] lg:w-auto lg:max-w-full"
          />
        </div>
      </section>

      <section className="bg-mist py-6 text-center">
        <p className="mx-auto max-w-3xl px-4 font-semibold text-navy">
          Bem-vindo à página oficial do núcleo territorial da Iniciativa Liberal da Trofa
        </p>
      </section>

      <div className="pt-20">
        <CarrosselBanners
          titulos={[
            ...avisos.map((a) => a.titulo),
            ...datas.map((d) => d.titulo),
            ...novos.map((a) => `Novo artigo: ${a.titulo}`),
            "Metro para a Trofa",
            "Trofa no topo da Educação",
            "Construir para o futuro",
            "Novo coordenador",
            "Dados da Trofa",
            "Impostos na Trofa",
            "Packs de Natal",
            "Opiniões liberais",
          ]}
        >
          {[
            ...avisos.map((a) => <BannerAviso key={a.id} a={a} />),
            ...datas.map((d) => d.banner),
            ...novos.map((a) => <BannerArtigo key={a.href} a={a} />),
            <BannerMetro key="metro" />,
            <BannerEducacao key="educacao" />,
            <BannerHabitacao key="habitacao" />,
            <BannerCoordenador key="coordenador" />,
            <BannerDados key="dados" />,
            <BannerImpostos key="impostos" />,
            <BannerNatal key="natal" />,
            <BannerArtigos key="artigos" />,
          ]}
        </CarrosselBanners>
      </div>

      <AgendaInicio />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-dark">
              No Instagram
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold text-navy md:text-5xl">
              Últimas publicações
            </h2>
          </div>
          <a
            href={links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 font-bold text-cyan-dark hover:underline"
          >
            Ver mais no Instagram ↗
          </a>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {ultimasPublicacoes.map((p) => (
            <li key={p.id}>
              <InstagramImage
                src={`/images/instagram/${p.id}.jpg`}
                alt={p.alt}
                href={`https://www.instagram.com/p/${p.id}/`}
                w={p.w}
                h={p.h}
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-cyan-dark">
          Os nossos valores
        </p>
        <h2 className="font-display mt-3 text-4xl font-bold text-navy md:text-5xl">
          O que defendemos
        </h2>
        <ol className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
          {principios.map((p, i) => (
            <li
              key={p.titulo}
              className="group relative w-[80%] shrink-0 snap-start overflow-hidden rounded-2xl bg-navy p-6 text-white transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan/20 sm:w-auto sm:p-8"
            >
              <span
                aria-hidden
                className="font-display absolute -right-2 -top-4 text-8xl font-bold text-white/5 transition group-hover:text-sun/20"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-sm font-bold text-sun">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-3 text-2xl font-bold leading-tight">{p.titulo}</h3>
              <p className="mt-4 text-white/90">{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <PedirConvite />



      <section className="bg-sun py-16 text-navy">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[1fr_220px]">
          <div className="text-center md:text-left">
            <h2 className="font-display text-4xl font-bold md:text-5xl">Faz-te membro</h2>
            <p className="mt-4 text-lg font-medium">
              Ajuda-nos a construir um futuro mais livre para a Trofa.
            </p>
            <Link
              href="/participa?t=membro"
              className="mt-8 inline-block rounded-full bg-navy px-8 py-3 font-bold text-white transition hover:bg-pink"
            >
              Quero fazer parte
            </Link>
          </div>
          <Image
            src="/images/geral/junta-te-onda-liberal.png"
            alt="Cartaz: Junta-te à onda liberal"
            width={288}
            height={358}
            className="mx-auto w-44 rounded-2xl shadow-xl md:w-full"
          />
        </div>
      </section>
    </>
  );
}
