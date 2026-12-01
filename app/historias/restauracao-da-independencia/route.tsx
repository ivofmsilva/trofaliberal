// Imagem para a história do Instagram da Restauração da Independência (1 de dezembro, 1080×1920): título, a pintura
// da aclamação de D. João IV (Veloso Salgado, 1908, domínio público), a frase da página e o endereço. Os anos contam-se
// sozinhos. As áreas de cima e de baixo ficam livres, porque o Instagram põe lá o perfil e a barra de resposta.
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { comemoracaoDe, valoresDe } from "@/lib/comemoracoes";
import { fontesHistoria, logoHistoria, TAMANHO_HISTORIA } from "@/lib/historia";

export const revalidate = 86400;

const pintura = await readFile(join(process.cwd(), "assets/historias/restauracao.jpg"));
const dataUri = (b: Buffer, tipo: string) => `data:${tipo};base64,${b.toString("base64")}`;

export async function GET() {
  const { anos } = valoresDe(comemoracaoDe("restauracao-da-independencia")!);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "250px 80px 260px",
          background: "linear-gradient(170deg, #0074b8 0%, #0062b9 45%, #0b2540 100%)",
          color: "#ffffff",
          fontFamily: "Jakarta",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, letterSpacing: 6, color: "#ffd500" }}>1 DE DEZEMBRO · 1640</div>
          <div style={{ display: "flex", marginTop: 26, fontFamily: "Grotesk", fontSize: 96, lineHeight: 1, letterSpacing: -2 }}>
            {`${anos} anos da Restauração da Independência`}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 920, height: 12, borderRadius: 999, overflow: "hidden" }}>
            <div style={{ display: "flex", width: "40%", background: "#046a38" }} />
            <div style={{ display: "flex", width: "60%", background: "#da291c" }} />
          </div>
          <img src={dataUri(pintura, "image/jpeg")} width={920} height={680} style={{ marginTop: 18, borderRadius: 32, objectFit: "cover" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 50, fontWeight: 500, lineHeight: 1.25 }}>O dia em que Portugal voltou</div>
          <div style={{ display: "flex", fontSize: 50, fontWeight: 800, lineHeight: 1.25, color: "#ffd500" }}>a decidir o seu destino.</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, marginTop: 48 }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 30, fontWeight: 500, color: "#dbe9f7" }}>Lê mais em</div>
              <div style={{ display: "flex", marginTop: 10, fontSize: 30, fontWeight: 800, color: "#0b2540", background: "#ffd500", borderRadius: 999, padding: "14px 24px" }}>
                trofaliberal.pt/restauracao-da-independencia
              </div>
            </div>
            <img src={logoHistoria} width={120} height={120} style={{ borderRadius: 999 }} />
          </div>
        </div>
      </div>
    ),
    { ...TAMANHO_HISTORIA, fonts: fontesHistoria },
  );
}
