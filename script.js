(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";

  // 18 distinct botanical flower varieties with unique geometry, palette & aura
  const FLOWER_VARIETIES = [
    {
      name: "Velvet Rose",
      shape: "rose",
      palA: ["#6b0d2c", "#d62958", "#ffb5ca"],
      palB: ["#4d071e", "#ad1842", "#ff8aa8"],
      palC: ["#99264a", "#ed587f", "#ffd9e4"],
      auraA: "rgba(255, 95, 145, 0.24)",
      auraB: "rgba(180, 65, 130, 0.13)",
      particles: ["rgba(255, 175, 205, ", "rgba(255, 224, 178, "]
    },
    {
      name: "Blush Peony",
      shape: "peony",
      palA: ["#9e1f4d", "#e44d7e", "#ffd0e2"],
      palB: ["#7d143c", "#d4376c", "#ffa6c4"],
      palC: ["#b83b68", "#f77aa4", "#ffe6ef"],
      auraA: "rgba(255, 138, 185, 0.24)",
      auraB: "rgba(205, 120, 255, 0.12)",
      particles: ["rgba(255, 195, 222, ", "rgba(255, 232, 200, "]
    },
    {
      name: "Starlight Lily",
      shape: "lily",
      palA: ["#c9966b", "#f5e8da", "#ffffff"],
      palB: ["#b57e52", "#ebd5c0", "#fff9f2"],
      palC: ["#e0b489", "#fff2e6", "#ffffff"],
      auraA: "rgba(255, 230, 195, 0.22)",
      auraB: "rgba(160, 185, 255, 0.12)",
      particles: ["rgba(255, 244, 214, ", "rgba(255, 214, 165, "]
    },
    {
      name: "Lavender Dahlia",
      shape: "dahlia",
      palA: ["#452075", "#8f5cd6", "#e6d1ff"],
      palB: ["#311459", "#7441bf", "#cfb0ff"],
      palC: ["#673aa6", "#ab7ef0", "#f2e6ff"],
      auraA: "rgba(166, 118, 255, 0.24)",
      auraB: "rgba(95, 135, 255, 0.13)",
      particles: ["rgba(214, 188, 255, ", "rgba(255, 224, 190, "]
    },
    {
      name: "Golden Sunflower",
      shape: "sunflower",
      palA: ["#b35900", "#f5a614", "#ffe975"],
      palB: ["#8c4100", "#d98207", "#ffd24c"],
      palC: ["#cc7000", "#ffbe2e", "#fff4a8"],
      auraA: "rgba(255, 195, 65, 0.24)",
      auraB: "rgba(235, 115, 35, 0.12)",
      particles: ["rgba(255, 225, 130, ", "rgba(255, 188, 95, "]
    },
    {
      name: "Sakura Blossom",
      shape: "sakura",
      palA: ["#c75b7a", "#f7a8be", "#fff0f5"],
      palB: ["#ab4463", "#eb89a5", "#ffe0ea"],
      palC: ["#de7896", "#ffc2d4", "#ffffff"],
      auraA: "rgba(255, 178, 206, 0.24)",
      auraB: "rgba(255, 215, 232, 0.12)",
      particles: ["rgba(255, 206, 226, ", "rgba(255, 240, 246, "]
    },
    {
      name: "Midnight Orchid",
      shape: "orchid",
      palA: ["#541463", "#b83bb5", "#f5b8ff"],
      palB: ["#3b0c47", "#91228f", "#e38cf2"],
      palC: ["#7c248c", "#d95cd6", "#fce3ff"],
      auraA: "rgba(212, 92, 235, 0.24)",
      auraB: "rgba(125, 85, 245, 0.13)",
      particles: ["rgba(240, 170, 255, ", "rgba(255, 210, 235, "]
    },
    {
      name: "Moonlight Tulip",
      shape: "tulip",
      palA: ["#a8293f", "#f26b6b", "#ffd4c2"],
      palB: ["#851b30", "#d94a54", "#ffb5a8"],
      palC: ["#c74254", "#ff8d85", "#ffe8df"],
      auraA: "rgba(255, 122, 128, 0.23)",
      auraB: "rgba(255, 186, 135, 0.12)",
      particles: ["rgba(255, 188, 175, ", "rgba(255, 232, 205, "]
    },
    {
      name: "Sky Hydrangea",
      shape: "hydrangea",
      palA: ["#284d96", "#6498eb", "#dbeeff"],
      palB: ["#1c3875", "#4c7dd6", "#bfd9ff"],
      palC: ["#3e69bd", "#87b6ff", "#f0f7ff"],
      auraA: "rgba(110, 168, 255, 0.24)",
      auraB: "rgba(135, 125, 255, 0.13)",
      particles: ["rgba(180, 218, 255, ", "rgba(224, 240, 255, "]
    },
    {
      name: "Sacred Lotus",
      shape: "lotus",
      palA: ["#b04372", "#f291b8", "#fff5fa"],
      palB: ["#8c2b56", "#de6d9b", "#ffd9ea"],
      palC: ["#cf618f", "#ffb5d3", "#ffffff"],
      auraA: "rgba(255, 152, 198, 0.24)",
      auraB: "rgba(255, 215, 170, 0.11)",
      particles: ["rgba(255, 210, 230, ", "rgba(255, 242, 214, "]
    },
    {
      name: "Wild Poppy",
      shape: "poppy",
      palA: ["#91160d", "#eb4626", "#ffb078"],
      palB: ["#6e0d07", "#cf2b15", "#ff8b59"],
      palC: ["#b52818", "#ff683b", "#ffd4ad"],
      auraA: "rgba(255, 96, 62, 0.24)",
      auraB: "rgba(255, 165, 85, 0.12)",
      particles: ["rgba(255, 165, 130, ", "rgba(255, 224, 175, "]
    },
    {
      name: "Royal Iris",
      shape: "iris",
      palA: ["#2b1e78", "#6552d9", "#c9c2ff"],
      palB: ["#1d1259", "#4a37b8", "#a89eff"],
      palC: ["#44349e", "#8775f5", "#e6e3ff"],
      auraA: "rgba(128, 108, 255, 0.25)",
      auraB: "rgba(92, 162, 255, 0.13)",
      particles: ["rgba(195, 185, 255, ", "rgba(255, 226, 150, "]
    },
    {
      name: "White Chamomile",
      shape: "daisy",
      palA: ["#b5c2d4", "#edf3fa", "#ffffff"],
      palB: ["#94a6bf", "#dce6f2", "#f7fbff"],
      palC: ["#cbd6e6", "#f5f9ff", "#ffffff"],
      auraA: "rgba(218, 235, 255, 0.2)",
      auraB: "rgba(255, 222, 128, 0.12)",
      particles: ["rgba(245, 250, 255, ", "rgba(255, 228, 145, "]
    },
    {
      name: "Sunset Marigold",
      shape: "marigold",
      palA: ["#a83505", "#f5761a", "#ffd166"],
      palB: ["#822502", "#d9590b", "#ffb340"],
      palC: ["#c74b0a", "#ff952b", "#ffe596"],
      auraA: "rgba(255, 142, 52, 0.24)",
      auraB: "rgba(255, 200, 75, 0.13)",
      particles: ["rgba(255, 195, 118, ", "rgba(255, 230, 150, "]
    },
    {
      name: "Tropical Hibiscus",
      shape: "hibiscus",
      palA: ["#94103c", "#f23876", "#ffc2d4"],
      palB: ["#6e082b", "#cc1f5a", "#ff94b8"],
      palC: ["#b82153", "#ff5c93", "#ffe0eb"],
      auraA: "rgba(255, 82, 142, 0.24)",
      auraB: "rgba(255, 155, 95, 0.12)",
      particles: ["rgba(255, 168, 202, ", "rgba(255, 226, 175, "]
    },
    {
      name: "Sapphire Bluebell",
      shape: "bluebell",
      palA: ["#233a8a", "#587ee6", "#cfe0ff"],
      palB: ["#182969", "#3f62c7", "#adc7ff"],
      palC: ["#3552b0", "#7ba1ff", "#e8f1ff"],
      auraA: "rgba(105, 145, 255, 0.24)",
      auraB: "rgba(160, 125, 255, 0.12)",
      particles: ["rgba(178, 205, 255, ", "rgba(225, 238, 255, "]
    },
    {
      name: "Apricot Ranunculus",
      shape: "ranunculus",
      palA: ["#b8462c", "#f58c6c", "#ffe2cf"],
      palB: ["#94311c", "#de6c4e", "#ffc4ab"],
      palC: ["#d46044", "#ffa98c", "#fff0e6"],
      auraA: "rgba(255, 155, 122, 0.24)",
      auraB: "rgba(255, 210, 165, 0.12)",
      particles: ["rgba(255, 205, 182, ", "rgba(255, 236, 208, "]
    },
    {
      name: "Crimson Anemone",
      shape: "anemone",
      palA: ["#6b092b", "#c91c52", "#ff9ebd"],
      palB: ["#4c051e", "#9e103d", "#ff709d"],
      palC: ["#8f143e", "#e6396f", "#ffc9da"],
      auraA: "rgba(235, 65, 118, 0.25)",
      auraB: "rgba(110, 95, 215, 0.13)",
      particles: ["rgba(255, 165, 198, ", "rgba(235, 225, 255, "]
    }
  ];

  // Shared balanced bouquet stem slots (all converging cleanly into ribbon at 450, 678)
  const BOUQUET_SLOTS = [
    {
      stem: "M 450 730 Q 445 465 450 212",
      x: 450, y: 212, scale: 1.08, rot: 0,
      stemDelay: 0.12, bloomDelay: 0.72, sway: 1.6, swayDur: 6.4,
      leaves: [{ t: 0.56, angle: -42, scale: 1.12 }, { t: 0.68, angle: 40, scale: 1.05 }]
    },
    {
      stem: "M 446 730 Q 382 495 332 276",
      x: 332, y: 276, scale: 0.96, rot: -12,
      stemDelay: 0.18, bloomDelay: 0.8, sway: 2.1, swayDur: 5.8,
      leaves: [{ t: 0.54, angle: -48, scale: 1.0 }]
    },
    {
      stem: "M 454 730 Q 518 495 568 276",
      x: 568, y: 276, scale: 0.96, rot: 12,
      stemDelay: 0.2, bloomDelay: 0.82, sway: 2.05, swayDur: 6.0,
      leaves: [{ t: 0.54, angle: 48, scale: 1.0 }]
    },
    {
      stem: "M 445 730 Q 402 535 372 372",
      x: 372, y: 372, scale: 1.08, rot: -8,
      stemDelay: 0.24, bloomDelay: 0.88, sway: 1.85, swayDur: 5.4,
      leaves: [{ t: 0.55, angle: -46, scale: 1.08 }]
    },
    {
      stem: "M 455 730 Q 498 535 528 372",
      x: 528, y: 372, scale: 1.08, rot: 8,
      stemDelay: 0.26, bloomDelay: 0.9, sway: 1.9, swayDur: 5.6,
      leaves: [{ t: 0.55, angle: 46, scale: 1.08 }]
    },
    {
      stem: "M 442 730 Q 325 555 256 410",
      x: 256, y: 410, scale: 0.94, rot: -24,
      stemDelay: 0.3, bloomDelay: 0.96, sway: 2.45, swayDur: 5.1,
      leaves: [{ t: 0.52, angle: -52, scale: 1.02 }]
    },
    {
      stem: "M 458 730 Q 575 555 644 410",
      x: 644, y: 410, scale: 0.94, rot: 24,
      stemDelay: 0.32, bloomDelay: 0.98, sway: 2.4, swayDur: 5.3,
      leaves: [{ t: 0.52, angle: 52, scale: 1.02 }]
    },
    {
      stem: "M 450 735 Q 450 565 450 388",
      x: 450, y: 388, scale: 1.2, rot: 0,
      stemDelay: 0.16, bloomDelay: 0.84, sway: 1.35, swayDur: 6.7,
      leaves: [{ t: 0.62, angle: -38, scale: 1.04 }, { t: 0.66, angle: 38, scale: 1.04 }]
    },
    {
      stem: "M 445 735 Q 375 598 326 484",
      x: 326, y: 484, scale: 0.92, rot: -15,
      stemDelay: 0.34, bloomDelay: 1.02, sway: 2.05, swayDur: 4.9,
      leaves: [{ t: 0.5, angle: -44, scale: 0.94 }]
    },
    {
      stem: "M 455 735 Q 525 598 574 484",
      x: 574, y: 484, scale: 0.92, rot: 15,
      stemDelay: 0.36, bloomDelay: 1.04, sway: 2.0, swayDur: 5.0,
      leaves: [{ t: 0.5, angle: 44, scale: 0.94 }]
    },
    {
      stem: "M 450 735 Q 446 615 448 504",
      x: 448, y: 504, scale: 0.96, rot: 3,
      stemDelay: 0.38, bloomDelay: 1.08, sway: 1.5, swayDur: 5.5,
      leaves: []
    }
  ];

  let currentStep = 0; // 0..17 = 18 flowers, 18 = "ily<3" finale
  let activeParticleColors = FLOWER_VARIETIES[0].particles;
  const pendingBursts = [];

  function el(tag, attrs = {}, styleVars = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    for (const [k, v] of Object.entries(styleVars)) {
      node.style.setProperty(k, String(v));
    }
    return node;
  }

  function setStemLength(pathEl) {
    try {
      const len = Math.ceil(pathEl.getTotalLength()) + 8;
      pathEl.style.setProperty("--len", `${len}`);
    } catch {
      pathEl.style.setProperty("--len", "520");
    }
  }

  function applyVarietyPalette(variety) {
    const sets = [
      ["pa", variety.palA],
      ["pb", variety.palB],
      ["pc", variety.palC]
    ];
    for (const [prefix, cols] of sets) {
      cols.forEach((c, idx) => {
        const stop = document.getElementById(`${prefix}-${idx}`);
        if (stop) stop.setAttribute("stop-color", c);
      });
    }
    document.documentElement.style.setProperty("--aura-a", variety.auraA);
    document.documentElement.style.setProperty("--aura-b", variety.auraB);
    activeParticleColors = variety.particles;
  }

  function createLeaf(x, y, angleDeg, scale = 1, grad = "leaf-grad-dark", delay = 0.65) {
    const startRot = angleDeg > 0 ? -24 : 24;
    const pos = el("g", {
      transform: `translate(${x}, ${y}) rotate(${angleDeg}) scale(${scale})`
    });
    const g = el("g", { class: "leaf-item" }, {
      "--l-start-rot": `${startRot}deg`,
      "--delay": `${delay}s`
    });
    g.appendChild(el("path", {
      d: "M 0 0 C -18 -18, -22 -52, 0 -78 C 22 -52, 18 -18, 0 0 Z",
      fill: `url(#${grad})`,
      stroke: "rgba(155, 235, 195, 0.18)",
      "stroke-width": "0.8"
    }));
    g.appendChild(el("path", {
      d: "M 0 -4 Q 1 -38 0 -72",
      fill: "none",
      stroke: "rgba(180, 245, 210, 0.25)",
      "stroke-width": "1.1",
      "stroke-linecap": "round"
    }));
    pos.appendChild(g);
    return pos;
  }

  function petalLayer(delay, dur = 0.9) {
    return el("g", { class: "petal-layer" }, {
      "--pdur": `${dur}s`,
      "--pdelay": `${delay}s`
    });
  }

  // 18 distinct SVG flower geometry builders
  function buildFlowerArt(shape, delay) {
    const g = el("g", { filter: "url(#bloom-glow)" });

    if (shape === "rose") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 6; i++) {
        l1.appendChild(el("path", {
          d: "M 0 6 C -28 -6, -34 -46, 0 -54 C 34 -46, 28 -6, 0 6 Z",
          fill: "url(#petal-grad-a)",
          stroke: "rgba(255, 225, 236, 0.22)",
          "stroke-width": "0.8",
          transform: `rotate(${i * 60})`
        }));
      }
      const l2 = petalLayer(delay + 0.14);
      for (let i = 0; i < 5; i++) {
        l2.appendChild(el("path", {
          d: "M 0 5 C -22 -4, -24 -36, 0 -42 C 24 -36, 22 -4, 0 5 Z",
          fill: "url(#petal-grad-b)",
          stroke: "rgba(255, 220, 234, 0.28)",
          "stroke-width": "0.8",
          transform: `rotate(${i * 72 + 24})`
        }));
      }
      const l3 = petalLayer(delay + 0.28);
      for (let i = 0; i < 4; i++) {
        l3.appendChild(el("path", {
          d: "M 0 4 C -14 -2, -16 -24, 0 -28 C 16 -24, 14 -2, 0 4 Z",
          fill: "url(#petal-grad-c)",
          transform: `rotate(${i * 90 + 12})`
        }));
      }
      const core = petalLayer(delay + 0.4, 0.75);
      core.appendChild(el("circle", { cx: 0, cy: 0, r: 7, fill: "url(#flower-core)" }));
      g.append(l1, l2, l3, core);
    } else if (shape === "peony") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 8; i++) {
        l1.appendChild(el("path", {
          d: "M 0 4 C -24 -12, -32 -48, 0 -58 C 32 -48, 24 -12, 0 4 Z",
          fill: "url(#petal-grad-a)",
          stroke: "rgba(255, 235, 245, 0.22)",
          "stroke-width": "0.8",
          transform: `rotate(${i * 45 + (i % 2 === 0 ? 4 : -4)})`,
          opacity: "0.94"
        }));
      }
      const l2 = petalLayer(delay + 0.14);
      for (let i = 0; i < 7; i++) {
        l2.appendChild(el("path", {
          d: "M 0 4 C -20 -8, -24 -38, 0 -44 C 24 -38, 20 -8, 0 4 Z",
          fill: "url(#petal-grad-b)",
          stroke: "rgba(255, 225, 238, 0.25)",
          "stroke-width": "0.8",
          transform: `rotate(${i * (360 / 7) + 22})`
        }));
      }
      const l3 = petalLayer(delay + 0.28);
      for (let i = 0; i < 5; i++) {
        l3.appendChild(el("path", {
          d: "M 0 3 C -14 -4, -15 -24, 0 -28 C 15 -24, 14 -4, 0 3 Z",
          fill: "url(#petal-grad-c)",
          transform: `rotate(${i * 72 + 10})`
        }));
      }
      const core = petalLayer(delay + 0.38, 0.75);
      core.appendChild(el("circle", { cx: 0, cy: 0, r: 9, fill: "url(#flower-core)" }));
      g.append(l1, l2, l3, core);
    } else if (shape === "lily") {
      const l1 = petalLayer(delay);
      const l2 = petalLayer(delay + 0.14);
      for (let i = 0; i < 6; i++) {
        const target = i % 2 === 0 ? l1 : l2;
        const p = el("g", { transform: `rotate(${i * 60})` });
        p.appendChild(el("path", {
          d: "M 0 0 C -16 -18, -19 -46, 0 -64 C 19 -46, 16 -18, 0 0 Z",
          fill: i % 2 === 0 ? "url(#petal-grad-a)" : "url(#petal-grad-c)",
          stroke: "rgba(255, 255, 255, 0.34)",
          "stroke-width": "0.8"
        }));
        p.appendChild(el("path", {
          d: "M 0 -4 Q 0 -30 0 -54",
          fill: "none",
          stroke: "rgba(255, 210, 175, 0.45)",
          "stroke-width": "1"
        }));
        target.appendChild(p);
      }
      const st = petalLayer(delay + 0.28, 0.8);
      for (let i = 0; i < 6; i++) {
        const a = i * 60 + 30;
        const rad = (a * Math.PI) / 180;
        const ex = (Math.cos(rad) * 20).toFixed(1);
        const ey = (Math.sin(rad) * 20).toFixed(1);
        st.appendChild(el("line", { x1: 0, y1: 0, x2: ex, y2: ey, stroke: "#ffe6a3", "stroke-width": "1.3" }));
        st.appendChild(el("ellipse", { cx: ex, cy: ey, rx: 3.2, ry: 1.8, fill: "#ffbe55", transform: `rotate(${a}, ${ex}, ${ey})` }));
      }
      st.appendChild(el("circle", { cx: 0, cy: 0, r: 5.5, fill: "url(#flower-core)" }));
      g.append(l1, l2, st);
    } else if (shape === "dahlia") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 14; i++) {
        l1.appendChild(el("path", {
          d: "M 0 2 C -9 -14, -11 -42, 0 -54 C 11 -42, 9 -14, 0 2 Z",
          fill: "url(#petal-grad-a)",
          stroke: "rgba(255, 240, 255, 0.22)",
          "stroke-width": "0.7",
          transform: `rotate(${i * (360 / 14)})`
        }));
      }
      const l2 = petalLayer(delay + 0.16);
      for (let i = 0; i < 10; i++) {
        l2.appendChild(el("path", {
          d: "M 0 2 C -8 -10, -9 -28, 0 -36 C 9 -28, 8 -10, 0 2 Z",
          fill: "url(#petal-grad-c)",
          transform: `rotate(${i * 36 + 15})`
        }));
      }
      const c = petalLayer(delay + 0.3, 0.75);
      c.appendChild(el("circle", { cx: 0, cy: 0, r: 10.5, fill: "url(#flower-core)" }));
      g.append(l1, l2, c);
    } else if (shape === "sunflower") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 18; i++) {
        l1.appendChild(el("path", {
          d: "M 0 0 C -7 -16, -9 -44, 0 -58 C 9 -44, 7 -16, 0 0 Z",
          fill: i % 2 === 0 ? "url(#petal-grad-a)" : "url(#petal-grad-c)",
          transform: `rotate(${i * 20})`
        }));
      }
      const l2 = petalLayer(delay + 0.14);
      for (let i = 0; i < 18; i++) {
        l2.appendChild(el("path", {
          d: "M 0 0 C -6 -14, -7 -36, 0 -48 C 7 -36, 6 -14, 0 0 Z",
          fill: "url(#petal-grad-b)",
          transform: `rotate(${i * 20 + 10})`
        }));
      }
      const c = petalLayer(delay + 0.26, 0.8);
      c.appendChild(el("circle", { cx: 0, cy: 0, r: 18, fill: "url(#dark-core)", stroke: "#ffbe45", "stroke-width": "1.6" }));
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 * Math.PI) / 180;
        c.appendChild(el("circle", { cx: (Math.cos(rad) * 11).toFixed(1), cy: (Math.sin(rad) * 11).toFixed(1), r: 1.5, fill: "#ffd66b" }));
      }
      g.append(l1, l2, c);
    } else if (shape === "sakura") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 5; i++) {
        l1.appendChild(el("path", {
          d: "M 0 2 C -18 -10, -24 -40, -6 -52 L 0 -44 L 6 -52 C 24 -40, 18 -10, 0 2 Z",
          fill: "url(#petal-grad-a)",
          stroke: "rgba(255, 240, 248, 0.35)",
          "stroke-width": "0.8",
          transform: `rotate(${i * 72})`
        }));
      }
      const st = petalLayer(delay + 0.2, 0.8);
      for (let i = 0; i < 10; i++) {
        const rad = (i * 36 * Math.PI) / 180;
        const r = i % 2 === 0 ? 17 : 13;
        const ex = (Math.cos(rad) * r).toFixed(1);
        const ey = (Math.sin(rad) * r).toFixed(1);
        st.appendChild(el("line", { x1: 0, y1: 0, x2: ex, y2: ey, stroke: "#ff9ebb", "stroke-width": "1" }));
        st.appendChild(el("circle", { cx: ex, cy: ey, r: 1.8, fill: "#fff0b8" }));
      }
      st.appendChild(el("circle", { cx: 0, cy: 0, r: 4.5, fill: "#ff6e99" }));
      g.append(l1, st);
    } else if (shape === "orchid") {
      const back = petalLayer(delay);
      // Dorsal sepal & two lower sepals
      [0, 140, 220].forEach((a) => {
        back.appendChild(el("path", {
          d: "M 0 0 C -14 -14, -14 -42, 0 -52 C 14 -42, 14 -14, 0 0 Z",
          fill: "url(#petal-grad-b)",
          stroke: "rgba(255, 220, 255, 0.25)",
          "stroke-width": "0.8",
          transform: `rotate(${a})`
        }));
      });
      const wings = petalLayer(delay + 0.16);
      // Wide butterfly lateral petals
      [-72, 72].forEach((a) => {
        wings.appendChild(el("path", {
          d: "M 0 0 C -26 -10, -34 -40, 0 -48 C 34 -40, 26 -10, 0 0 Z",
          fill: "url(#petal-grad-a)",
          stroke: "rgba(255, 230, 255, 0.3)",
          "stroke-width": "0.9",
          transform: `rotate(${a})`
        }));
      });
      const lip = petalLayer(delay + 0.28, 0.8);
      lip.appendChild(el("path", {
        d: "M 0 -4 C -16 6, -20 28, 0 34 C 20 28, 16 6, 0 -4 Z",
        fill: "url(#petal-grad-c)",
        stroke: "#ffe69e",
        "stroke-width": "0.9"
      }));
      lip.appendChild(el("circle", { cx: 0, cy: 4, r: 6, fill: "url(#flower-core)" }));
      g.append(back, wings, lip);
    } else if (shape === "tulip") {
      const l1 = petalLayer(delay);
      l1.appendChild(el("path", {
        d: "M 0 10 C -28 0, -34 -40, -10 -56 C 4 -44, 6 -16, 0 10 Z",
        fill: "url(#petal-grad-b)",
        stroke: "rgba(255, 235, 245, 0.25)",
        "stroke-width": "0.8"
      }));
      l1.appendChild(el("path", {
        d: "M 0 10 C 28 0, 34 -40, 10 -56 C -4 -44, -6 -16, 0 10 Z",
        fill: "url(#petal-grad-b)",
        stroke: "rgba(255, 235, 245, 0.25)",
        "stroke-width": "0.8"
      }));
      const l2 = petalLayer(delay + 0.16);
      l2.appendChild(el("path", {
        d: "M 0 12 C -23 -2, -19 -46, 0 -60 C 19 -46, 23 -2, 0 12 Z",
        fill: "url(#petal-grad-c)",
        stroke: "rgba(255, 245, 250, 0.35)",
        "stroke-width": "0.9"
      }));
      g.append(l1, l2);
    } else if (shape === "hydrangea") {
      const offsets = [
        [0, 0], [-24, -14], [24, -14], [-14, -32], [16, -32], [-20, 16], [20, 16]
      ];
      offsets.forEach(([ox, oy], idx) => {
        const sub = petalLayer(delay + idx * 0.05, 0.85);
        const cluster = el("g", { transform: `translate(${ox}, ${oy}) scale(0.54)` });
        for (let i = 0; i < 4; i++) {
          cluster.appendChild(el("path", {
            d: "M 0 0 C -18 -8, -22 -32, 0 -38 C 22 -32, 18 -8, 0 0 Z",
            fill: idx % 2 === 0 ? "url(#petal-grad-a)" : "url(#petal-grad-c)",
            stroke: "rgba(255, 255, 255, 0.28)",
            "stroke-width": "1",
            transform: `rotate(${i * 90 + idx * 18})`
          }));
        }
        cluster.appendChild(el("circle", { cx: 0, cy: 0, r: 5, fill: "#fff7cc" }));
        sub.appendChild(cluster);
        g.appendChild(sub);
      });
    } else if (shape === "lotus") {
      const l1 = petalLayer(delay);
      [-55, -28, 0, 28, 55].forEach((a, i) => {
        l1.appendChild(el("path", {
          d: "M 0 14 C -18 -8, -18 -44, 0 -60 C 18 -44, 18 -8, 0 14 Z",
          fill: i % 2 === 0 ? "url(#petal-grad-a)" : "url(#petal-grad-b)",
          stroke: "rgba(255, 245, 250, 0.3)",
          "stroke-width": "0.8",
          transform: `rotate(${a})`
        }));
      });
      const l2 = petalLayer(delay + 0.16);
      [-16, 0, 16].forEach((a) => {
        l2.appendChild(el("path", {
          d: "M 0 12 C -15 -6, -14 -40, 0 -56 C 14 -40, 15 -6, 0 12 Z",
          fill: "url(#petal-grad-c)",
          stroke: "rgba(255, 255, 255, 0.38)",
          "stroke-width": "0.9",
          transform: `rotate(${a})`
        }));
      });
      const pod = petalLayer(delay + 0.28, 0.75);
      pod.appendChild(el("ellipse", { cx: 0, cy: -8, rx: 10, ry: 6, fill: "url(#flower-core)" }));
      g.append(l1, l2, pod);
    } else if (shape === "poppy") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 5; i++) {
        l1.appendChild(el("path", {
          d: "M 0 4 C -30 -4, -36 -42, -12 -52 Q 0 -46 12 -52 C 36 -42, 30 -4, 0 4 Z",
          fill: i % 2 === 0 ? "url(#petal-grad-a)" : "url(#petal-grad-c)",
          stroke: "rgba(255, 220, 195, 0.24)",
          "stroke-width": "0.8",
          transform: `rotate(${i * 72})`,
          opacity: "0.92"
        }));
      }
      const c = petalLayer(delay + 0.22, 0.8);
      c.appendChild(el("circle", { cx: 0, cy: 0, r: 12, fill: "url(#dark-core)" }));
      for (let i = 0; i < 12; i++) {
        const rad = (i * 30 * Math.PI) / 180;
        c.appendChild(el("circle", { cx: (Math.cos(rad) * 14).toFixed(1), cy: (Math.sin(rad) * 14).toFixed(1), r: 1.8, fill: "#ffd878" }));
      }
      g.append(l1, c);
    } else if (shape === "iris") {
      const falls = petalLayer(delay);
      [-125, 125, 180].forEach((a) => {
        falls.appendChild(el("path", {
          d: "M 0 0 C -20 -10, -22 -42, 0 -52 C 22 -42, 20 -10, 0 0 Z",
          fill: "url(#petal-grad-b)",
          stroke: "rgba(225, 220, 255, 0.28)",
          "stroke-width": "0.8",
          transform: `rotate(${a})`
        }));
      });
      const standards = petalLayer(delay + 0.16);
      [-28, 0, 28].forEach((a) => {
        standards.appendChild(el("path", {
          d: "M 0 4 C -16 -10, -18 -44, 0 -58 C 18 -44, 16 -10, 0 4 Z",
          fill: "url(#petal-grad-c)",
          stroke: "rgba(245, 240, 255, 0.35)",
          "stroke-width": "0.8",
          transform: `rotate(${a})`
        }));
      });
      const beard = petalLayer(delay + 0.28, 0.75);
      beard.appendChild(el("ellipse", { cx: 0, cy: 6, rx: 6, ry: 11, fill: "url(#flower-core)" }));
      g.append(falls, standards, beard);
    } else if (shape === "daisy") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 16; i++) {
        l1.appendChild(el("path", {
          d: "M 0 0 C -6 -14, -7 -44, 0 -56 C 7 -44, 6 -14, 0 0 Z",
          fill: i % 2 === 0 ? "url(#petal-grad-a)" : "url(#petal-grad-c)",
          transform: `rotate(${i * 22.5})`
        }));
      }
      const c = petalLayer(delay + 0.2, 0.75);
      c.appendChild(el("circle", { cx: 0, cy: 0, r: 14, fill: "url(#flower-core)" }));
      g.append(l1, c);
    } else if (shape === "marigold") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 14; i++) {
        l1.appendChild(el("path", {
          d: "M 0 2 C -14 -10, -16 -38, -6 -48 Q 0 -42 6 -48 C 16 -38, 14 -10, 0 2 Z",
          fill: "url(#petal-grad-a)",
          transform: `rotate(${i * (360 / 14)})`
        }));
      }
      const l2 = petalLayer(delay + 0.14);
      for (let i = 0; i < 10; i++) {
        l2.appendChild(el("path", {
          d: "M 0 2 C -12 -8, -14 -28, 0 -36 C 14 -28, 12 -8, 0 2 Z",
          fill: "url(#petal-grad-c)",
          transform: `rotate(${i * 36 + 18})`
        }));
      }
      const l3 = petalLayer(delay + 0.26);
      for (let i = 0; i < 6; i++) {
        l3.appendChild(el("path", {
          d: "M 0 2 C -8 -4, -9 -18, 0 -22 C 9 -18, 8 -4, 0 2 Z",
          fill: "#ffe47a",
          transform: `rotate(${i * 60})`
        }));
      }
      g.append(l1, l2, l3);
    } else if (shape === "hibiscus") {
      const l1 = petalLayer(delay);
      for (let i = 0; i < 5; i++) {
        l1.appendChild(el("path", {
          d: "M 0 2 C -24 -10, -32 -44, -8 -54 Q 0 -49 8 -54 C 32 -44, 24 -10, 0 2 Z",
          fill: "url(#petal-grad-a)",
          stroke: "rgba(255, 225, 238, 0.25)",
          "stroke-width": "0.8",
          transform: `rotate(${i * 72})`
        }));
      }
      const col = petalLayer(delay + 0.24, 0.8);
      col.appendChild(el("circle", { cx: 0, cy: 0, r: 9, fill: "url(#petal-grad-b)" }));
      col.appendChild(el("path", { d: "M 0 0 Q 6 -22 14 -38", fill: "none", stroke: "#ffd8e4", "stroke-width": "2.4", "stroke-linecap": "round" }));
      col.appendChild(el("circle", { cx: 14, cy: -38, r: 4, fill: "#ffd65c" }));
      col.appendChild(el("circle", { cx: 10, cy: -31, r: 2.8, fill: "#ffea85" }));
      col.appendChild(el("circle", { cx: 17, cy: -32, r: 2.6, fill: "#ffea85" }));
      g.append(l1, col);
    } else if (shape === "bluebell") {
      const bells = [
        { x: -12, y: -6, r: -28, s: 0.92 },
        { x: 14, y: -18, r: 24, s: 0.86 },
        { x: -2, y: -34, r: -10, s: 0.8 }
      ];
      bells.forEach((bl, idx) => {
        const l = petalLayer(delay + idx * 0.1, 0.9);
        const bell = el("g", { transform: `translate(${bl.x}, ${bl.y}) rotate(${bl.r}) scale(${bl.s})` });
        bell.appendChild(el("path", {
          d: "M 0 -22 C -14 -16, -16 6, -24 18 Q -12 12 -6 20 Q 0 12 6 20 Q 12 12 24 18 C 16 6, 14 -16, 0 -22 Z",
          fill: idx % 2 === 0 ? "url(#petal-grad-a)" : "url(#petal-grad-c)",
          stroke: "rgba(225, 238, 255, 0.32)",
          "stroke-width": "0.9"
        }));
        bell.appendChild(el("circle", { cx: 0, cy: 14, r: 2.6, fill: "#fff7cc" }));
        l.appendChild(bell);
        g.appendChild(l);
      });
    } else if (shape === "ranunculus") {
      const rings = [
        { count: 10, r: 50, grad: "petal-grad-a", d: 0 },
        { count: 8, r: 38, grad: "petal-grad-b", d: 0.1 },
        { count: 6, r: 26, grad: "petal-grad-c", d: 0.2 },
        { count: 5, r: 15, grad: "petal-grad-a", d: 0.3 }
      ];
      rings.forEach((rg, ri) => {
        const l = petalLayer(delay + rg.d, 0.85);
        for (let i = 0; i < rg.count; i++) {
          const w = rg.r * 0.56;
          l.appendChild(el("path", {
            d: `M 0 3 C ${-w} -4, ${-w} ${-rg.r}, 0 ${-rg.r - 4} C ${w} ${-rg.r}, ${w} -4, 0 3 Z`,
            fill: `url(#${rg.grad})`,
            stroke: "rgba(255, 238, 228, 0.25)",
            "stroke-width": "0.7",
            transform: `rotate(${i * (360 / rg.count) + ri * 17})`
          }));
        }
        g.appendChild(l);
      });
    } else {
      // anemone
      const l1 = petalLayer(delay);
      for (let i = 0; i < 8; i++) {
        l1.appendChild(el("path", {
          d: "M 0 3 C -22 -8, -28 -44, 0 -54 C 28 -44, 22 -8, 0 3 Z",
          fill: i % 2 === 0 ? "url(#petal-grad-a)" : "url(#petal-grad-c)",
          stroke: "rgba(255, 225, 240, 0.25)",
          "stroke-width": "0.8",
          transform: `rotate(${i * 45})`
        }));
      }
      const c = petalLayer(delay + 0.22, 0.8);
      c.appendChild(el("circle", { cx: 0, cy: 0, r: 13, fill: "#161126" }));
      for (let i = 0; i < 14; i++) {
        const rad = (i * (360 / 14) * Math.PI) / 180;
        c.appendChild(el("circle", { cx: (Math.cos(rad) * 15.5).toFixed(1), cy: (Math.sin(rad) * 15.5).toFixed(1), r: 1.7, fill: "#f7ecff" }));
      }
      g.append(l1, c);
    }

    return g;
  }

  function buildWrapAndRibbon() {
    const back = document.getElementById("wrap-back");
    const front = document.getElementById("wrap-front");
    back.innerHTML = "";
    front.innerHTML = "";

    back.appendChild(el("path", {
      d: "M 235 455 Q 340 420 450 432 Q 560 420 665 455 L 555 835 L 345 835 Z",
      fill: "url(#wrap-paper-back)",
      stroke: "rgba(180, 190, 235, 0.14)",
      "stroke-width": "1.4"
    }));
    back.appendChild(el("path", {
      d: "M 268 475 Q 355 435 450 455 Q 545 435 632 475 L 560 660 L 340 660 Z",
      fill: "rgba(225, 200, 230, 0.06)",
      stroke: "rgba(255, 225, 240, 0.1)",
      "stroke-width": "1"
    }));

    front.appendChild(el("path", {
      d: "M 265 555 Q 360 615 462 685 L 530 840 L 345 840 Z",
      fill: "url(#wrap-paper-front)",
      stroke: "rgba(195, 205, 245, 0.16)",
      "stroke-width": "1.3"
    }));
    front.appendChild(el("path", {
      d: "M 635 555 Q 540 615 438 685 L 370 840 L 555 840 Z",
      fill: "url(#wrap-paper-front)",
      stroke: "rgba(195, 205, 245, 0.18)",
      "stroke-width": "1.3"
    }));

    const ribbon = el("g", { filter: "url(#soft-glow)" });
    ribbon.appendChild(el("path", {
      d: "M 392 668 Q 450 684 508 668 L 502 688 Q 450 702 398 688 Z",
      fill: "url(#ribbon-grad)",
      stroke: "rgba(255, 195, 220, 0.25)",
      "stroke-width": "1"
    }));
    ribbon.appendChild(el("path", {
      d: "M 446 678 C 405 648, 368 665, 384 692 C 398 712, 434 694, 446 682 Z",
      fill: "url(#ribbon-grad)",
      stroke: "rgba(255, 195, 220, 0.26)",
      "stroke-width": "1"
    }));
    ribbon.appendChild(el("path", {
      d: "M 454 678 C 495 648, 532 665, 516 692 C 502 712, 466 694, 454 682 Z",
      fill: "url(#ribbon-grad)",
      stroke: "rgba(255, 195, 220, 0.26)",
      "stroke-width": "1"
    }));
    ribbon.appendChild(el("path", {
      d: "M 444 686 Q 424 755 396 825 L 414 832 Q 438 762 450 692 Z",
      fill: "url(#ribbon-grad)"
    }));
    ribbon.appendChild(el("path", {
      d: "M 456 686 Q 478 755 508 825 L 490 832 Q 466 762 450 692 Z",
      fill: "url(#ribbon-grad)"
    }));
    ribbon.appendChild(el("ellipse", {
      cx: 450, cy: 680, rx: 11, ry: 9,
      fill: "#9c436b",
      stroke: "rgba(255, 205, 225, 0.35)",
      "stroke-width": "1"
    }));
    front.appendChild(ribbon);
  }

  function buildBackFoliage() {
    const foliage = document.getElementById("foliage-back");
    foliage.innerHTML = "";

    const leafSpecs = [
      { x: 425, y: 615, angle: -46, scale: 1.85, grad: "leaf-grad-dark", delay: 0.4 },
      { x: 475, y: 615, angle: 46, scale: 1.85, grad: "leaf-grad-dark", delay: 0.44 },
      { x: 395, y: 585, angle: -62, scale: 1.7, grad: "leaf-grad-light", delay: 0.5 },
      { x: 505, y: 585, angle: 62, scale: 1.7, grad: "leaf-grad-light", delay: 0.54 },
      { x: 440, y: 540, angle: -18, scale: 1.9, grad: "leaf-grad-dark", delay: 0.46 },
      { x: 465, y: 540, angle: 16, scale: 1.9, grad: "leaf-grad-dark", delay: 0.48 },
      { x: 365, y: 560, angle: -74, scale: 1.45, grad: "leaf-grad-dark", delay: 0.58 },
      { x: 535, y: 560, angle: 74, scale: 1.45, grad: "leaf-grad-dark", delay: 0.6 }
    ];

    for (const s of leafSpecs) {
      const wrap = el("g", { class: "sway-unit" }, {
        "--sway-deg": "1.6deg",
        "--sway-dur": `${5.8 + Math.random() * 1.6}s`,
        "--sway-delay": "1.6s"
      });
      wrap.appendChild(createLeaf(s.x, s.y, s.angle, s.scale, s.grad, s.delay));
      foliage.appendChild(wrap);
    }

    const eucalyptusBranches = [
      { d: "M 442 675 Q 335 505 228 324", side: -1, delay: 0.25 },
      { d: "M 458 675 Q 565 505 672 324", side: 1, delay: 0.3 },
      { d: "M 448 675 Q 410 430 374 196", side: -0.4, delay: 0.22 }
    ];

    eucalyptusBranches.forEach((b, idx) => {
      const unit = el("g", { class: "sway-unit" }, {
        "--sway-deg": `${1.8 + idx * 0.35}deg`,
        "--sway-dur": `${6.2 + idx * 0.6}s`,
        "--sway-delay": "1.7s"
      });
      const stem = el("path", {
        d: b.d,
        class: "stem-path",
        stroke: "url(#stem-grad-2)",
        "stroke-width": "3.2"
      }, {
        "--dur": "1.15s",
        "--delay": `${b.delay}s`
      });
      unit.appendChild(stem);
      foliage.appendChild(unit);
      setStemLength(stem);

      try {
        const total = stem.getTotalLength();
        for (let t = 0.42; t <= 0.96; t += 0.13) {
          const pt = stem.getPointAtLength(total * t);
          const sign = (Math.round(t * 10) % 2 === 0 ? 1 : -1) * (b.side >= 0 ? 1 : -1);
          const leafPos = el("g", {
            transform: `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${sign * 46}) scale(0.9)`
          });
          const leaf = el("g", { class: "leaf-item" }, {
            "--l-start-rot": `${sign * -24}deg`,
            "--delay": `${b.delay + 0.3 + t * 0.45}s`
          });
          leaf.appendChild(el("ellipse", {
            cx: 0, cy: -14, rx: 11, ry: 15,
            fill: "url(#eucalyptus-grad)",
            stroke: "rgba(175, 235, 225, 0.22)",
            "stroke-width": "0.8"
          }));
          leafPos.appendChild(leaf);
          unit.appendChild(leafPos);
        }
      } catch {
        // Ignore if geometry unavailable
      }
    });
  }

  function buildFillers() {
    const fillerLayer = document.getElementById("filler-layer");
    fillerLayer.innerHTML = "";

    const clusters = [
      { stem: "M 442 675 Q 375 490 295 360", x: 295, y: 360, delay: 0.85, sway: 2.4 },
      { stem: "M 458 675 Q 525 490 605 360", x: 605, y: 360, delay: 0.9, sway: 2.5 },
      { stem: "M 446 675 Q 415 440 390 265", x: 390, y: 265, delay: 0.92, sway: 2.1 },
      { stem: "M 454 675 Q 485 440 512 265", x: 512, y: 265, delay: 0.95, sway: 2.2 },
      { stem: "M 440 675 Q 335 555 248 478", x: 248, y: 478, delay: 0.98, sway: 2.3 },
      { stem: "M 460 675 Q 565 555 652 478", x: 652, y: 478, delay: 1.0, sway: 2.3 }
    ];

    clusters.forEach((c, idx) => {
      const unit = el("g", { class: "sway-unit" }, {
        "--sway-deg": `${c.sway}deg`,
        "--sway-dur": `${5.2 + idx * 0.45}s`,
        "--sway-delay": "1.8s"
      });
      const stem = el("path", {
        d: c.stem,
        class: "stem-path",
        stroke: "rgba(95, 165, 130, 0.72)",
        "stroke-width": "2"
      }, {
        "--dur": "1.05s",
        "--delay": `${c.delay - 0.45}s`
      });
      unit.appendChild(stem);
      fillerLayer.appendChild(unit);
      setStemLength(stem);

      const clusterPos = el("g", { transform: `translate(${c.x}, ${c.y})` });
      const cluster = el("g", { class: "filler-cluster" }, { "--delay": `${c.delay}s` });

      const dotOffsets = [
        [0, 0, 5.2], [-18, -14, 4.2], [19, -12, 4.4],
        [-10, -30, 3.8], [14, -28, 3.9], [0, -42, 3.5],
        [-24, 6, 3.3], [24, 8, 3.4]
      ];
      dotOffsets.forEach(([dx, dy, r], j) => {
        cluster.appendChild(el("line", {
          x1: 0, y1: 10, x2: dx, y2: dy,
          stroke: "rgba(130, 195, 165, 0.5)",
          "stroke-width": "1"
        }));
        const dotPos = el("g", { transform: `translate(${dx}, ${dy})` });
        const dotWrap = el("g", { class: "filler-twinkle" }, {
          "--tdur": `${2.6 + (j % 4) * 0.55}s`,
          "--tdelay": `${1.8 + (j % 3) * 0.4}s`
        });
        dotWrap.appendChild(el("circle", { cx: 0, cy: 0, r: r * 1.9, fill: "rgba(255, 240, 250, 0.16)" }));
        dotWrap.appendChild(el("circle", { cx: 0, cy: 0, r, fill: "#fff6fb" }));
        dotPos.appendChild(dotWrap);
        cluster.appendChild(dotPos);
      });

      clusterPos.appendChild(cluster);
      unit.appendChild(clusterPos);
    });
  }

  function buildMainFlowers(variety) {
    const flowersLayer = document.getElementById("flowers-layer");
    flowersLayer.innerHTML = "";

    BOUQUET_SLOTS.forEach((b, idx) => {
      const unit = el("g", { class: "sway-unit" }, {
        "--sway-deg": `${b.sway}deg`,
        "--sway-dur": `${b.swayDur}s`,
        "--sway-delay": `${1.5 + (idx % 4) * 0.22}s`
      });

      const stem = el("path", {
        d: b.stem,
        class: "stem-path",
        stroke: idx % 2 === 0 ? "url(#stem-grad-1)" : "url(#stem-grad-2)",
        "stroke-width": "5.2"
      }, {
        "--dur": "1.1s",
        "--delay": `${b.stemDelay}s`
      });

      unit.appendChild(stem);
      flowersLayer.appendChild(unit);
      setStemLength(stem);

      if (b.leaves && b.leaves.length) {
        try {
          const total = stem.getTotalLength();
          for (const lf of b.leaves) {
            const pt = stem.getPointAtLength(total * lf.t);
            unit.appendChild(createLeaf(
              pt.x.toFixed(1),
              pt.y.toFixed(1),
              lf.angle,
              lf.scale,
              idx % 2 === 0 ? "leaf-grad-light" : "leaf-grad-dark",
              b.stemDelay + 0.4
            ));
          }
        } catch {
          // Ignore if geometry unavailable
        }
      }

      // Outer SVG-positioned wrapper kept strictly separate from CSS animation transforms
      const headPos = el("g", {
        transform: `translate(${b.x}, ${b.y}) rotate(${b.rot}) scale(${b.scale})`
      });
      const head = el("g", { class: "flower-head" }, {
        "--f-start-rot": `${b.rot > 0 ? -14 : 14}deg`,
        "--fdur": "1.1s",
        "--delay": `${b.bloomDelay}s`
      });
      const breathe = el("g", { class: "flower-breathe" }, {
        "--bdur": `${4.8 + (idx % 5) * 0.55}s`,
        "--bdelay": `${b.bloomDelay + 1.1}s`
      });

      breathe.appendChild(buildFlowerArt(variety.shape, b.bloomDelay + 0.06));
      head.appendChild(breathe);
      headPos.appendChild(head);
      unit.appendChild(headPos);
    });
  }

  function renderStage(step, fullEntrance = false) {
    const scene = document.getElementById("bouquet-scene");
    const glow = document.getElementById("ambient-glow");
    const finale = document.getElementById("finale-message");
    const hud = document.getElementById("hud-label");
    const nameEl = document.getElementById("flower-name");
    const countEl = document.getElementById("flower-count");
    const flowersLayer = document.getElementById("flowers-layer");
    const foliageBack = document.getElementById("foliage-back");
    const fillerLayer = document.getElementById("filler-layer");

    if (step === 18) {
      // Finale: show "ily<3" while keeping gentle bouquet motion behind
      scene.classList.add("is-finale");
      finale.classList.add("is-visible");
      finale.setAttribute("aria-hidden", "false");
      hud.classList.add("is-hidden");
      document.documentElement.style.setProperty("--aura-a", "rgba(255, 118, 178, 0.28)");
      document.documentElement.style.setProperty("--aura-b", "rgba(255, 195, 155, 0.16)");
      activeParticleColors = ["rgba(255, 175, 210, ", "rgba(255, 224, 185, "];
      return;
    }

    const variety = FLOWER_VARIETIES[step];
    scene.classList.remove("is-finale");
    finale.classList.remove("is-visible");
    finale.setAttribute("aria-hidden", "true");
    hud.classList.remove("is-hidden");

    nameEl.textContent = variety.name;
    countEl.textContent = `${step + 1} / ${FLOWER_VARIETIES.length}`;
    applyVarietyPalette(variety);

    if (fullEntrance) {
      scene.classList.add("is-resetting");
      glow.classList.add("is-resetting");
      buildWrapAndRibbon();
      buildBackFoliage();
      buildFillers();
      buildMainFlowers(variety);
      void scene.offsetWidth;
      scene.classList.remove("is-resetting");
      glow.classList.remove("is-resetting");
    } else {
      flowersLayer.classList.add("is-reblooming");
      foliageBack.classList.add("is-reblooming");
      fillerLayer.classList.add("is-reblooming");
      buildBackFoliage();
      buildFillers();
      buildMainFlowers(variety);
      void document.body.offsetWidth;
      flowersLayer.classList.remove("is-reblooming");
      foliageBack.classList.remove("is-reblooming");
      fillerLayer.classList.remove("is-reblooming");
    }
  }

  function spawnSparkles(x, y, count = 16) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.55 + Math.random() * 1.85;
      pendingBursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.85,
        r: 1.5 + Math.random() * 2.6,
        alpha: 0.95,
        decay: 0.013 + Math.random() * 0.012,
        color: activeParticleColors[Math.floor(Math.random() * activeParticleColors.length)]
      });
    }
  }

  function initParticles() {
    const canvas = document.getElementById("particles-canvas");
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const motes = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createMote(fromBottom = false) {
      return {
        x: Math.random() * width,
        y: fromBottom ? height + Math.random() * 40 : Math.random() * height,
        r: 1.1 + Math.random() * 2.4,
        vy: -(0.2 + Math.random() * 0.45),
        vx: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        wobble: 0.2 + Math.random() * 0.45,
        alphaMax: 0.3 + Math.random() * 0.55,
        life: Math.random() * 400,
        color: activeParticleColors[Math.floor(Math.random() * activeParticleColors.length)]
      };
    }

    resize();
    window.addEventListener("resize", resize);

    const count = Math.min(56, Math.max(28, Math.floor((width * height) / 26000)));
    for (let i = 0; i < count; i++) {
      motes.push(createMote(false));
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function tick() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.life += 0.02;
        m.y += m.vy;
        m.x += m.vx + Math.sin(m.life + m.phase) * m.wobble * 0.35;

        const twinkle = 0.55 + 0.45 * Math.sin(m.life * 1.8 + m.phase);
        const alpha = m.alphaMax * twinkle;

        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.4);
        grad.addColorStop(0, `${m.color}${alpha.toFixed(3)})`);
        grad.addColorStop(0.5, `${m.color}${(alpha * 0.35).toFixed(3)})`);
        grad.addColorStop(1, `${m.color}0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.4, 0, Math.PI * 2);
        ctx.fill();

        if (m.y < -20 || m.x < -30 || m.x > width + 30) {
          motes[i] = createMote(true);
        }
      }

      for (let i = pendingBursts.length - 1; i >= 0; i--) {
        const b = pendingBursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy -= 0.015;
        b.vx *= 0.985;
        b.alpha -= b.decay;

        if (b.alpha <= 0) {
          pendingBursts.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 3.5);
        grad.addColorStop(0, `${b.color}${b.alpha.toFixed(3)})`);
        grad.addColorStop(1, `${b.color}0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function initBreezeInteraction() {
    const root = document.documentElement;
    let rafId = null;
    let targetDeg = 0;
    let targetX = 0;

    function applyBreeze() {
      root.style.setProperty("--wind-deg", `${targetDeg.toFixed(2)}deg`);
      root.style.setProperty("--wind-x", `${targetX.toFixed(1)}px`);
      rafId = null;
    }

    window.addEventListener("pointermove", (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetDeg = nx * 2.4;
      targetX = nx * 8;
      if (!rafId) rafId = requestAnimationFrame(applyBreeze);
    });

    window.addEventListener("pointerleave", () => {
      targetDeg = 0;
      targetX = 0;
      if (!rafId) rafId = requestAnimationFrame(applyBreeze);
    });
  }

  function initControls() {
    const tapHint = document.getElementById("tap-hint");
    const replayBtn = document.getElementById("replay-btn");

    // Clicking anywhere advances through the 18 flowers -> "ily<3" -> loops back to 1
    window.addEventListener("pointerdown", (e) => {
      if (e.target.closest("#replay-btn")) return;

      tapHint.classList.add("is-gone");
      currentStep = (currentStep + 1) % (FLOWER_VARIETIES.length + 1);
      const loopedFromFinale = currentStep === 0;

      renderStage(currentStep, loopedFromFinale);
      spawnSparkles(e.clientX, e.clientY, currentStep === 18 ? 28 : 16);
    });

    replayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentStep = 0;
      renderStage(0, true);
    });
  }

  // Initial load: Flower 1 rises smoothly from the bottom
  renderStage(0, true);
  initParticles();
  initBreezeInteraction();
  initControls();
})();
