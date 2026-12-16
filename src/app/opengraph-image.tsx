import { ImageResponse } from "next/og";
import { freePlan } from "@/lib/plans";

export const alt = "SalarySaathi: from daily attendance to a clear payslip";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#16335b", color: "#fff" }}>
        <div style={{ width: 28, background: "#f0a11b" }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px" }}>
          <div style={{ fontSize: 44, color: "#f0a11b" }}>SalarySaathi</div>
          <div style={{ fontSize: 88, lineHeight: 1.08, letterSpacing: -3 }}>From daily attendance to a clear payslip</div>
          <div style={{ display: "flex", justifyContent: "space-between", borderTop: "2px solid #35527c", paddingTop: 32, fontSize: 32, color: "#cbd7e8" }}>
            <span>Android app for small businesses in India</span>
            <span style={{ color: "#a7e8cb" }}>{`Free for ${freePlan.maxStaff} staff`}</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
