(function () {
  const PRESETS = {
    focus: {
      id: 'focus',
      p: 'y',
      q: '-x - 0.2*y',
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
      p: 'x',
      q: '-y',
      mode: 'compact',
      label: { ca: 'Sella lineal', 'pt-br': 'Sela linear', es: 'Silla lineal', en: 'Linear saddle', fr: 'Col linéaire' },
      guide: {
        'pt-br': 'Sela hiperbólica em (0,0) com separatrizes ao longo dos eixos; observe os quatro setores no disco e o encontro com o círculo do infinito.',
        en: 'Hyperbolic saddle at (0,0) with separatrices along the axes meeting the circle at infinity.'
      },
      ref: 'Linear / P4 baseline'
    },
    vdp: {
      id: 'vdp',
      p: 'y',
      q: '(1 - x*x)*y - x',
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
