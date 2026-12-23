import { ImageResponse } from "next/og";

export const alt = "2S Consulting · Tenemos la clave para que tu empresa crezca";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen para compartir en redes, generada en build (sin imágenes externas). */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0f0e",
          color: "#ffffff",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -160,
            width: 560,
            height: 560,
            borderRadius: 9999,
            border: "56px solid rgba(46,211,174,0.18)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40, fontWeight: 800 }}>2S consulting</div>
          <div style={{ fontSize: 18, letterSpacing: 6, color: "rgba(255,255,255,0.6)" }}>
            CREACTIVE THINKING
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05 }}>
            Tenemos la clave para que tu empresa
          </div>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, color: "#2ed3ae" }}>
            crezca.
          </div>
        </div>
        <div style={{ fontSize: 26, color: "rgba(255,255,255,0.7)" }}>
          Innovación estratégica · Transformación digital · Marketing creativo · Desde 2005
        </div>
      </div>
    ),
    size,
  );
}
