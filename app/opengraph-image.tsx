import { ImageResponse } from "next/og";

// Required by `output: "export"`: generate this image once at build time.
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Emeraldo Faris Aufar - Digital Marketer & Aspiring Software Engineer";

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "80px",
                    background: "#ffffff",
                    color: "#111827",
                    fontFamily: "sans-serif",
                }}
            >
                <div style={{ fontSize: 80, fontWeight: 600, lineHeight: 1.1 }}>
                    Emeraldo Faris Aufar
                </div>
                <div style={{ fontSize: 36, marginTop: 28, color: "#525252" }}>
                    Digital Marketer & Aspiring Software Engineer
                </div>
                <div style={{ fontSize: 26, marginTop: 56, color: "#737373" }}>
                    emeraldofaris.com
                </div>
            </div>
        ),
        { ...size }
    );
}
