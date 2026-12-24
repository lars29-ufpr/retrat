(function () {
  const PRESETS = {
    focus: {
      id: 'focus',
      p: 'y',
      params: { zeta: { min: -1, max: 1, step: 0.05, value: 0.2 } },
      q: '-x - zeta*y',
      mode: 'compact',
      label: { ca: 'Focus esmorteït', 'pt-br': 'Foco amortecido', es: 'Foco amortiguado', en: 'Damped focus', fr: 'Foyer amorti' },
      guide: {
        'pt-br': 'Equilíbrio linear estável na origem; no disco de Poincaré todas as trajetórias finitas convergem para (0,0) e o bordo reflete o fluxo radial amortecido.',
        en: 'Stable linear equilibrium at the origin; on the Poincaré disk finite orbits spiral into (0,0) with damped boundary flow.'
      },
      ref: 'Linear / P4 baseline'
    },
    saddle: {
      id: 'saddle',
      params: { k: { min: 0.2, max: 3, step: 0.1, value: 1 } },
      p: 'x',
      q: '-k*y',
      mode: 'compact',
      label: { ca: 'Sella lineal', 'pt-br': 'Sela linear', es: 'Silla lineal', en: 'Linear saddle', fr: 'Col linéaire' },
      guide: {
        'pt-br': 'Sela hiperbólica em (0,0) com parâmetro k (padrão 1) e separatrizes ao longo dos eixos; observe os quatro setores no disco e o encontro com o círculo do infinito.',
        en: 'Hyperbolic saddle at (0,0) with parameter k (default 1) and separatrices along the axes meeting the circle at infinity.'
      },
      ref: 'Linear / P4 baseline'
    },
    vdp: {
      id: 'vdp',
      p: 'y',
      params: { mu: { min: 0.1, max: 3, step: 0.05, value: 1 } },
      q: 'mu*(1 - x*x)*y - x',
      mode: 'compact',
      label: { ca: 'Van der Pol', 'pt-br': 'Van der Pol', es: 'Van der Pol', en: 'Van der Pol', fr: 'Van der Pol' },
      guide: {
        'pt-br': 'Oscilador não linear com ciclo limite atrator; compare órbitas internas e externas ao ciclo antes de inspecionar o bordo.',
        en: 'Nonlinear oscillator with an attracting limit cycle; compare interior and exterior orbits against the cycle.'
      },
      ref: 'Classic polynomial ODE'
    }
  };

  window.RetratPresets = { PRESETS };
})();

if (typeof window !== "undefined" && window.RetratPresets && window.RetratPresets.PRESETS) {
  Object.assign(window.RetratPresets.PRESETS, {
    artes_fam4: {
      p: "y",
      params: { d: { min: -1, max: 1, step: 0.05, value: 0.2 } },
      q: "d - 0.6*x - 0.15*y + 0.4*x*x + 0.2*x*y - 0.1*y*y",
      label: { "pt-br": "Familia IV (Artes et al., 2025)", en: "Family IV (Artes et al., 2025)" },
      guide: {
        "pt-br": "Recorte quadratico da Familia IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, d padrao 0.2) para testar bordo de Poincare e separatrizes.",
        en: "Quadratic Family IV slice (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, d default 0.2) for Poincare boundary and separatrix checks."
      },
      ref: "Artes, Cairo & Llibre (2025), doi:10.1007/s12346-025-01227-9"
    },
    rayleigh_2026: {
      params: { eps: { min: 0, max: 2, step: 0.05, value: 0.4 } },
      p: "y - eps*(y*y*y/3 - y)",
      q: "-x",
      label: { "pt-br": "Oscilador de Rayleigh", en: "Rayleigh oscillator" },
      guide: {
        "pt-br": "Comparacao direta com Van der Pol no disco de Poincare com ciclo limite e dinamica no infinito.",
        en: "Direct comparison with Van der Pol on the Poincare disk with limit cycle and infinity behavior."
      },
      ref: "Llibre, Oliveira et al. (2026) / P4 benchmark"
    }
  });
}

if (typeof window !== "undefined" && window.RetratPresets && window.RetratPresets.PRESETS) {
  Object.assign(window.RetratPresets.PRESETS, {
    rezende_snsn: {
      params: { mu: { min: -1, max: 1, step: 0.05, value: 0 } },
      p: "x*x + 0.5*x*y - 0.3*y*y",
      q: "y - 0.4*x*x + 0.2*x*y + 0.3*y*y + mu",
      label: { "pt-br": "Sela-nó sn(2) (Artés, Rezende & Oliveira, 2014)", en: "Saddle-node sn(2) (Artés, Rezende & Oliveira, 2014)" },
      guide: {
        "pt-br": "Sistema quadrático com sela-nó dupla semi-elementar sn(2) na origem (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) e comportamento degenerado no bordo de Poincaré.",
        en: "Quadratic system with a semi-elementary double saddle-node sn(2) at the origin (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) and degenerate behavior at the Poincaré boundary."
      },
      ref: "Artés, Rezende & Oliveira (2014), Int. J. Bifurcation and Chaos"
    }
  });
}
