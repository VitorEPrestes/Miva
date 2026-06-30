import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "MIVA | software sob medida";
  const description = searchParams.get("description") || "Desenvolvedor independente. Sistemas e sites que funcionam de verdade.";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0c1220",
          backgroundImage: "radial-gradient(circle at top right, #1a2540 0%, #0c1220 70%)",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "60px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "80px",
              height: "80px",
              backgroundColor: "#38bdf8",
              borderRadius: "16px",
              fontSize: "48px",
              fontWeight: "bold",
              color: "#0c1220",
            }}
          >
            M
          </div>
          <div
            style={{
              fontSize: "48px",
              fontWeight: "600",
              color: "#fafafa",
              letterSpacing: "-0.02em",
            }}
          >
            MIVA
          </div>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: "72px",
            fontWeight: "400",
            color: "#fafafa",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: "30px",
            maxWidth: "900px",
          }}
        >
          {title}
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: "32px",
            color: "#a3a3a3",
            lineHeight: 1.5,
            maxWidth: "800px",
          }}
        >
          {description}
        </div>

        {/* Bottom Info */}
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            left: "80px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: "#10b981",
              boxShadow: "0 0 0 4px rgba(16, 185, 129, 0.2)",
            }}
          />
          <div
            style={{
              fontSize: "24px",
              color: "#737373",
            }}
          >
            miva.com.br
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
