"use client";
import React, { useState } from "react";

/**
 * StyleCopyPage
 * - Shows colors, typography and spacing tokens
 * - "Copy value" copies only the raw value (#058270 / 1.5rem / 1rem ...)
 * - "Copy Tailwind" copies a set of Tailwind utility classes (arbitrary-value friendly),
 *   so you can paste directly into className.
 *
 * Note: Tailwind arbitrary values (e.g. bg-[#058270], text-[1.5rem]) require Tailwind JIT / v2.2+.
 */

export default function StyleCopyPage() {
  const theme = {
    palette: {
      primary: { main: "#058270", light: "#ccfbf1", dark: "" },
      secondary: { main: "#212529", dark: "#000000" },
      grey: { 400: "#ececec" },
      background: {
        default: "#ffffff",
        secondary: "#F5F5F5",
        scroll: "#ecf0f1",
        darkgreen: "#033A32",
      },
      error: { main: "rgb(220 38 38)" },
    },
    typography: {
      fontFamily: "Outfit, sans-serif",
      heading: { fontSize: "2.5em", color: "#000000" },
      subheading: { fontSize: "1.5em", color: "#000000" },
      fieldname: { fontSize: "1em", fontWeight: "bold", color: "#000000" },
      placeholder: { fontSize: "0.9em", color: "#aaa" },
      h8: { color: "#000000", fontWeight: "500", fontSize: "1.2rem" },
      h7: { color: "#000000", fontWeight: "bold", fontSize: "1.5rem" },
      h6: { color: "#0D0D0D", fontSize: "1.5rem", fontWeight: "500" },
      h5: { color: "#000000", fontSize: "1.5rem", fontWeight: "500" },
      subtitle2: { color: "#0D0D0D", fontSize: "1.1rem", fontWeight: 500 },
      subtitle3: { color: "#0D0D0D", fontSize: "1rem", fontWeight: 400, marginBottom: "4px" },
      subtitle1: { fontWeight: 500, color: "#058270" },
      body1: { color: "#058270" },
      errorMsg: { color: "#ff9e9e" },
      errorSandyBrown: { color: "#FF0000" },
    },
    modules: {
      submitButtonsBox: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        margin: "auto",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "2rem",
        height: "8%",
      },
    },
  };

  const [copied, setCopied] = useState(null);

  const copy = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text ?? "");
      setCopied(id);
      setTimeout(() => setCopied(null), 1300);
    } catch (e) {
      console.error("Copy failed", e);
    }
  };

  // Safe extractor: returns string for a color-like value or null
  const getColor = (val) => {
    if (val === "" ) return "";
    if (val == null) return null;
    if (typeof val === "string") return val;
    if (typeof val === "object") {
      if (val.color) return val.color;
      if (val.main) return val.main;
      return String(val);
    }
    return null;
  };

  // helper to convert rgb(...) to hex if needed (simple support for rgb(r g b) or rgb(r,g,b))
  const rgbToHex = (rgb) => {
    if (!rgb || typeof rgb !== "string") return rgb;
    const m = rgb.match(/rgb\\s*\\(\\s*([0-9]+)\\s*,?\\s*([0-9]+)\\s*,?\\s*([0-9]+)\\s*\\)/i);
    if (!m) return rgb;
    const r = parseInt(m[1], 10), g = parseInt(m[2], 10), b = parseInt(m[3], 10);
    const toHex = (n) => n.toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  // Build color tokens — all values should be strings
  const colorItems = [
    ["primary.main", getColor(theme.palette.primary.main)],
    ["primary.light", getColor(theme.palette.primary.light)],
    ["secondary.main", getColor(theme.palette.secondary.main)],
    ["secondary.dark", getColor(theme.palette.secondary.dark)],
    ["grey.400", getColor(theme.palette.grey[400])],
    ["background.default", getColor(theme.palette.background.default)],
    ["background.secondary", getColor(theme.palette.background.secondary)],
    ["background.scroll", getColor(theme.palette.background.scroll)],
    ["background.darkgreen", getColor(theme.palette.background.darkgreen)],
    ["error.main", getColor(theme.palette.error.main)],
    ["errorSandyBrown", getColor(theme.typography.errorSandyBrown)],
  ];

  const typographyItems = Object.entries(theme.typography).filter(([k]) => k !== "fontFamily");

  const spacingItems = [
    ["gap-sm", "0.5rem"],
    ["gap-md", "1rem"],
    ["gap-lg", "2rem"],
    ["pad-sm", "0.25rem"],
    ["pad-md", "0.5rem"],
    ["pad-lg", "1rem"],
    ["margin-sm", "0.25rem"],
    ["margin-md", "0.5rem"],
    ["margin-lg", "1rem"],
  ];

  // Helper to produce a "tailwind friendly" color classes string (approx 10 classes)
  const tailwindForColor = (hexOrRgb) => {
    if (!hexOrRgb) return "";
    let color = hexOrRgb.trim();
    color = rgbToHex(color); // convert rgb to hex if needed
    // ensure hex starts with #
    if (!color.startsWith("#") && !color.startsWith("rgb")) color = `#${color}`;

    // Example list of utilities (10-ish) using arbitrary values allowed in Tailwind JIT:
    // - background, text, border, placeholder, ring, hover:bg, hover:text, focus:ring, from-to for gradients, shadow with rgba
    const classes = [
      `bg-[${color}]`,
      `text-[${color}]`,
      `border-[${color}]`,
      `placeholder:[color:var(--tw-placeholder-color,${color})]`, // fallback; some setups may not parse
      `hover:bg-[${color}]/90`,
      `hover:text-[${color}]`,
      `focus:ring-[3px] focus:ring-[${color}]`,
      `from-[${color}]`,
      `to-[${color}]`,
      // subtle shadow using rgba converted from hex (approx 0.12 alpha)
      `shadow-[0_8px_30px_rgba(${hexToRgbArray(color).join(",")},0.08)]`,
    ];

    return classes.join(" ");
  };

  // Convert hex to r,g,b array; accepts hex (#rrggbb) or rgb string; returns [r,g,b]
  function hexToRgbArray(hex) {
    if (!hex) return [0, 0, 0];
    if (hex.startsWith("rgb")) {
      const m = hex.match(/([0-9]+)\\s*,?\\s*([0-9]+)\\s*,?\\s*([0-9]+)/);
      if (m) return [m[1], m[2], m[3]];
    }
    const cleaned = hex.replace("#", "");
    if (cleaned.length === 3) {
      return cleaned.split("").map((c) => parseInt(c + c, 16));
    }
    const r = parseInt(cleaned.substring(0, 2), 16);
    const g = parseInt(cleaned.substring(2, 4), 16);
    const b = parseInt(cleaned.substring(4, 6), 16);
    return [r, g, b];
  }

  // Helper to produce Tailwind classes for typography (arbitrary values)
  const tailwindForTypography = (props) => {
    if (!props) return "";
    const classes = [];
    if (props.fontSize) classes.push(`text-[${props.fontSize}]`);
    if (props.color) {
      const c = getColor(props.color);
      classes.push(`text-[${rgbToHex(c) ?? c}]`);
    }
    if (props.fontWeight) {
      // numeric or named. If numeric present, use font-[500] style, else map to font-medium/bold
      const w = String(props.fontWeight);
      if (/^\\d+$/.test(w)) classes.push(`font-[${w}]`);
      else {
        if (w.toLowerCase().includes("bold")) classes.push("font-bold");
        else if (w.toLowerCase().includes("medium")) classes.push("font-medium");
      }
    }
    if (props.marginTop) classes.push(`mt-[${props.marginTop}]`);
    if (props.marginBottom) classes.push(`mb-[${props.marginBottom}]`);
    // pad extra useful classes to reach ~6-8 tokens
    classes.push("leading-[1.2]", "tracking-[0.01em]");
    return classes.join(" ");
  };

  // Helper to produce Tailwind classes for spacing token (use arbitrary values)
  const tailwindForSpacing = (value) => {
    if (!value) return "";
    // produce ten-ish classes reusing the value in px/py/p/m/gap
    const classes = [
      `p-[${value}]`,
      `pt-[${value}]`,
      `pb-[${value}]`,
      `pl-[${value}]`,
      `pr-[${value}]`,
      `px-[${value}]`,
      `py-[${value}]`,
      `m-[${value}]`,
      `gap-[${value}]`,
      `space-x-[${value}]`,
    ];
    return classes.join(" ");
  };

  return (
    <div style={{ fontFamily: theme.typography.fontFamily }} className="p-8 min-h-screen bg-[#F5F5F5]">
      <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;800&display=swap"
        rel="stylesheet"
      />

      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">
          Style playground — click "Copy value" or "Copy Tailwind"
        </h1>

        {/* Colors */}
        <section className="mb-6">
          <h2 className="font-semibold mb-3">Colors</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {colorItems.map(([name, val]) => {
              const safeHex = getColor(val);
              const tw = tailwindForColor(safeHex);
              return (
                <div key={name} className="rounded overflow-hidden border">
                  <div
                    style={{ background: safeHex || "transparent" }}
                    className="h-20 flex items-end p-2"
                    aria-hidden
                  >
                    <div className="bg-white bg-opacity-70 px-2 rounded text-xs font-medium">
                      {safeHex || "—"}
                    </div>
                  </div>

                  <div className="p-3 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium">{name}</div>
                        <div className="text-xs text-gray-500">{safeHex || "empty"}</div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => copy(safeHex ?? "", `color-value-${name}`)}
                          className="px-3 py-1 border rounded text-sm"
                        >
                          {copied === `color-value-${name}` ? "Copied" : "Copy value"}
                        </button>

                        <button
                          onClick={() => copy(tw, `color-tw-${name}`)}
                          className="px-3 py-1 border rounded text-sm"
                        >
                          {copied === `color-tw-${name}` ? "Copied" : "Copy Tailwind"}
                        </button>
                      </div>
                    </div>

                    <div className="text-xs text-gray-600 break-words">{tw}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Typography */}
        <section className="mb-6">
          <h2 className="font-semibold mb-3">Typography</h2>

          <div className="space-y-3">
            <div className="flex items-center justify-between bg-gray-50 p-3 rounded">
              <div>
                <div className="text-sm text-gray-600">Font family</div>
                <div className="font-medium">{theme.typography.fontFamily}</div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => copy(theme.typography.fontFamily, "font-family-value")}
                  className="px-3 py-1 border rounded text-sm"
                >
                  {copied === "font-family-value" ? "Copied" : "Copy value"}
                </button>
                <button
                  onClick={() => copy(`font-family:[${theme.typography.fontFamily}]`, "font-family-tw")}
                  className="px-3 py-1 border rounded text-sm"
                >
                  {copied === "font-family-tw" ? "Copied" : "Copy Tailwind"}
                </button>
              </div>
            </div>

            {typographyItems.map(([name, props]) => {
              const safeFontSize = props?.fontSize ?? undefined;
              const safeColor = getColor(props?.color) ?? undefined;
              const safeWeight = props?.fontWeight ?? undefined;
              const valueParts = [];
              if (safeFontSize) valueParts.push(safeFontSize);
              if (safeColor) valueParts.push(safeColor);
              if (safeWeight) valueParts.push(String(safeWeight));
              const rawValue = valueParts.join(" ");
              const tw = tailwindForTypography(props);

              return (
                <div key={name} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                  <div>
                    <div style={{ fontSize: safeFontSize, color: safeColor, fontWeight: safeWeight }}>
                      {name} — The quick brown fox jumps over the lazy dog
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{JSON.stringify(props)}</div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => copy(rawValue, `typography-value-${name}`)}
                        className="px-3 py-1 border rounded text-sm"
                      >
                        {copied === `typography-value-${name}` ? "Copied" : "Copy value"}
                      </button>

                      <button
                        onClick={() => copy(tw, `typography-tw-${name}`)}
                        className="px-3 py-1 border rounded text-sm"
                      >
                        {copied === `typography-tw-${name}` ? "Copied" : "Copy Tailwind"}
                      </button>
                    </div>
                    <div className="text-xs text-gray-600 break-words">{tw}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Spacing */}
        <section className="mb-6">
          <h2 className="font-semibold mb-3">Spacing (examples)</h2>
          <div className="grid grid-cols-3 gap-4">
            {spacingItems.map(([name, value]) => {
              const tw = tailwindForSpacing(value);
              return (
                <div key={name} className="bg-gray-50 p-3 rounded flex flex-col gap-2 items-start">
                  <div className="flex w-full items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">{name}</div>
                      <div className="text-xs text-gray-500">{value}</div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => copy(value, `spacing-value-${name}`)}
                        className="px-3 py-1 border rounded text-sm"
                      >
                        {copied === `spacing-value-${name}` ? "Copied" : "Copy value"}
                      </button>
                      <button
                        onClick={() => copy(tw, `spacing-tw-${name}`)}
                        className="px-3 py-1 border rounded text-sm"
                      >
                        {copied === `spacing-tw-${name}` ? "Copied" : "Copy Tailwind"}
                      </button>
                    </div>
                  </div>

                  <div className="w-full h-8 bg-white border flex items-center justify-center">example box</div>
                  <div className="text-xs text-gray-600 break-words">{tw}</div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-6 text-sm text-gray-600">
          Tip: "Copy Tailwind" uses arbitrary value syntax (e.g. <code>bg-[#058270]</code>, <code>text-[1.5rem]</code>).
          This requires Tailwind JIT / v2.2+. If you want these mapped to standard Tailwind tokens (e.g. <code>text-lg</code>,
          <code>p-2</code>), I can add a mapping step to pick the nearest standard classes instead.
        </div>
      </div>
    </div>
  );
}
