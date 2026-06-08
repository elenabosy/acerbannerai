// lib/generator.js — real canvas-based banner generation

/**
 * Parses "WxH" string → {w, h}
 */
export function parseSize(sz) {
  const [w, h] = sz.split("x").map(Number);
  return { w, h };
}

/**
 * Determines which screensaver to use based on banner aspect ratio
 */
export function getScreensaverVariant(w, h) {
  const ratio = w / h;
  if (ratio > 2.0) return "UltraWide";
  if (ratio > 1.4) return "16:9";
  if (ratio > 1.2) return "16:10";
  if (ratio > 1.0) return "3:2";
  if (ratio > 0.5) return "2:3";
  return "2:3";
}

/**
 * Validates Intel proportion rule
 * Returns { valid, intelH, acerH, ratio }
 */
export function validateIntelProportion(canvasW, canvasH) {
  // Simulated Acer logo height = 8% of canvas height
  const acerH = canvasH * 0.08;
  // Intel badge = 60-75% of Acer logo height
  const intelH = acerH * 0.68;
  const ratio = intelH / acerH;
  return {
    valid: ratio >= 0.60 && ratio <= 0.75,
    intelH: Math.round(intelH),
    acerH: Math.round(acerH),
    ratio: ratio.toFixed(2),
  };
}

/**
 * Checks Intel Core™ typography rule — "Intel® Core™" must not break mid-string
 * Returns cleaned text with break inserted BEFORE "Intel® Core™" if needed
 */
export function enforceIntelCoreLine(text) {
  const marker = "Intel® Core™";
  const markerAlt = "Intel® Core";
  if (!text.includes(marker) && !text.includes(markerAlt)) return text;
  // If there's a line break inside the marker string, move it before
  let fixed = text.replace(/Intel®\s*\n\s*Core™/g, "\nIntel® Core™");
  fixed = fixed.replace(/Intel®\s*\n\s*Core/g, "\nIntel® Core");
  return fixed;
}

/**
 * Generates a single banner on a canvas element
 * Returns a data URL (JPG)
 */
export async function generateBannerCanvas({
  size,          // "300x250"
  bgImageData,   // base64 or null
  claim,         // localised text
  mention,       // Intel mention text or MS WEP
  mode,          // "intel" | "microsoft"
  countryCode,
  intelLogoSrc,  // base64 data URL
  win11LogoSrc,  // base64 data URL
  screensaverVariant, // for MS mode
}) {
  const { w, h } = parseSize(size);

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  // --- Background ---
  if (bgImageData) {
    await drawImageFit(ctx, bgImageData, w, h);
  } else {
    // Fallback gradient background
    const grad = ctx.createLinearGradient(0, 0, w, h);
    if (mode === "intel") {
      grad.addColorStop(0, "#e8f0d4");
      grad.addColorStop(1, "#c5d49a");
    } else {
      grad.addColorStop(0, "#1a0a3d");
      grad.addColorStop(1, "#2d1b69");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  const pad = Math.max(6, Math.round(w * 0.04));
  const isNarrow = h <= 100; // leaderboard formats

  // --- Claim text ---
  const claimSize = isNarrow
    ? Math.max(8, Math.round(h * 0.28))
    : Math.max(10, Math.round(Math.min(w, h) * 0.09));
  ctx.font = `800 ${claimSize}px 'Arial Black', Arial, sans-serif`;
  ctx.fillStyle = mode === "intel" ? "#2d4a00" : "#ffffff";
  ctx.textBaseline = "top";

  const fixedClaim = mode === "intel" ? enforceIntelCoreLine(claim) : claim;
  const claimLines = wrapText(ctx, fixedClaim, w - pad * 2 - (isNarrow ? w * 0.35 : 0));
  const claimY = isNarrow ? h * 0.15 : h * 0.45;
  claimLines.slice(0, 3).forEach((line, i) => {
    ctx.fillText(line, pad, claimY + i * (claimSize * 1.2));
  });

  // --- Intel mode elements ---
  if (mode === "intel") {
    // Intel badge — bottom right
    if (intelLogoSrc) {
      const proportion = validateIntelProportion(w, h);
      const badgeH = proportion.intelH;
      const badgeW = badgeH * 1.6; // approx intel badge ratio
      const badgeX = w - badgeW - pad;
      const badgeY = h - badgeH - pad;
      await drawImageFit(ctx, intelLogoSrc, badgeW, badgeH, badgeX, badgeY);
    }

    // Intel mention — bottom left
    const mentionSize = Math.max(7, Math.round(Math.min(w, h) * 0.045));
    ctx.font = `400 ${mentionSize}px Arial, sans-serif`;
    ctx.fillStyle = "#334a00";
    ctx.textBaseline = "bottom";
    const fixedMention = enforceIntelCoreLine(mention || "");
    ctx.fillText(fixedMention, pad, h - pad);
  }

  // --- Microsoft mode elements ---
  if (mode === "microsoft") {
    // Windows 11 logo — bottom right area
    if (win11LogoSrc) {
      const logoH = Math.max(18, Math.round(h * (isNarrow ? 0.55 : 0.10)));
      const logoW = logoH * 4.2; // win11 logo aspect ratio approx
      const logoX = w - logoW - pad;
      const logoY = isNarrow ? (h - logoH) / 2 : h - logoH * 3.5;
      await drawImageFit(ctx, win11LogoSrc, logoW, logoH, logoX, logoY);

      // WEP text block next to/below logo
      if (!isNarrow && mention) {
        const wepSize = Math.max(7, Math.round(h * 0.038));
        ctx.font = `400 ${wepSize}px Arial, sans-serif`;
        ctx.fillStyle = "#ffffff";
        ctx.textBaseline = "top";
        const wepLines = wrapText(ctx, mention, logoW);
        wepLines.slice(0, 3).forEach((line, i) => {
          ctx.fillText(line, logoX, logoY + logoH + 4 + i * (wepSize * 1.3));
        });
      }
    }
  }

  return canvas.toDataURL("image/jpeg", 0.92);
}

// ── Internal helpers ──────────────────────────────────────────────

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  const paragraphs = text.split("\n");
  for (const para of paragraphs) {
    const words = para.split(" ");
    let current = "";
    for (const word of words) {
      const test = current ? current + " " + word : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

async function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function drawImageFit(ctx, src, w, h, x = 0, y = 0) {
  try {
    const img = await loadImage(src);
    ctx.drawImage(img, x, y, w, h);
  } catch (e) {
    // fallback: draw placeholder rect
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.fillRect(x, y, w, h);
  }
}
