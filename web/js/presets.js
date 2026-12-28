(function () {
  const PRESETS = {
    focus: {
      id: 'focus',
      p: 'y',
      params: { zeta: { min: -1, max: 1, step: 0.05, value: 0.2 } },
      q: '-x - zeta*y',
      mode: 'compact',
      label: {
        ca: 'Focus esmorteït',
        'pt-br': 'Foco amortecido',
        es: 'Foco amortiguado',
        en: 'Damped focus',
        fr: 'Foyer amorti',
        de: 'Gedämpfter Fokus',
        it: 'Fuoco smorzato',
        ru: 'Затухающий фокус',
        bg: 'Затихващ фокус',
        uk: 'Затухаючий фокус',
        ja: '減衰焦点',
        'zh-Hans': '阻尼焦点'
      },
      guide: {
        ca: 'Equilibri lineal estable a l’origen; al disc de Poincaré totes les trajectòries finites convergeixen en espiral cap a (0,0) i la frontera reflecteix el flux radial esmorteït.',
        'pt-br': 'Equilíbrio linear estável na origem; no disco de Poincaré todas as trajetórias finitas convergem para (0,0) e o bordo reflete o fluxo radial amortecido.',
        es: 'Equilibrio lineal estable en el origen; en el disco de Poincaré todas las trayectorias finitas convergen en espiral hacia (0,0) y el borde refleja el flujo radial amortiguado.',
        en: 'Stable linear equilibrium at the origin; on the Poincaré disk finite orbits spiral into (0,0) with damped boundary flow.',
        fr: 'Équilibre linéaire stable à l’origine ; sur le disque de Poincaré, toutes les trajectoires finies convergent en spirale vers (0,0) et le bord reflète le flot radial amorti.',
        de: 'Stabiles lineares Gleichgewicht im Ursprung; auf der Poincaré-Kreisscheibe spiralen alle endlichen Orbits nach (0,0) mit gedämpftem Randfluss.',
        it: 'Equilibrio lineare stabile nell’origine; sul disco di Poincaré tutte le traiettorie finite convergono a spirale verso (0,0) con flusso smorzato sul bordo.',
        ru: 'Устойчивое линейное равновесие в начале координат; на диске Пуанкаре все конечные орбиты спирально сходятся к (0,0) при затухающем потоке на границе.',
        bg: 'Устойчиво линейно равновесие в началото; върху диска на Поанкаре всички крайни орбити се свиват спирално към (0,0) при затихващ граничен поток.',
        uk: 'Стійка лінійна рівновага в початку координат; на диску Пуанкаре всі скінченні орбіти спірально збігаються до (0,0) із затухаючим потоком на межі.',
        ja: '原点にある安定な線形平衡点。ポアンカレ円板上で有限軌道はすべて (0,0) へ渦巻き状に収束し、境界には減衰する放射流が現れます。',
        'zh-Hans': '原点处的稳定线性平衡点；在庞加莱圆盘上，所有有限轨道均螺旋收敛至 (0,0)，边界呈现出阻尼径向流。'
      },
      ref: 'Linear / P4 baseline'
    },
    saddle: {
      id: 'saddle',
      params: { k: { min: 0.2, max: 3, step: 0.1, value: 1 } },
      p: 'x',
      q: '-k*y',
      mode: 'compact',
      label: {
        ca: 'Sella lineal',
        'pt-br': 'Sela linear',
        es: 'Silla lineal',
        en: 'Linear saddle',
        fr: 'Col linéaire',
        de: 'Linearer Sattel',
        it: 'Sella lineare',
        ru: 'Линейное седло',
        bg: 'Линейно седло',
        uk: 'Лінійне сідло',
        ja: '線形鞍点',
        'zh-Hans': '线性鞍点'
      },
      guide: {
        ca: 'Sella hiperbòlica a (0,0) amb paràmetre k (per defecte 1) i separatrius al llarg dels eixos; observeu els quatre sectors al disc i la seva trobada amb el cercle de l’infinit.',
        'pt-br': 'Sela hiperbólica em (0,0) com parâmetro k (padrão 1) e separatrizes ao longo dos eixos; observe os quatro setores no disco e o encontro com o círculo do infinito.',
        es: 'Silla hiperbólica en (0,0) con parámetro k (valor por defecto 1) y separatrices a lo largo de los ejes; observe los cuatro sectores en el disco y su encuentro con el círculo del infinito.',
        en: 'Hyperbolic saddle at (0,0) with parameter k (default 1) and separatrices along the axes meeting the circle at infinity.',
        fr: 'Col hyperbolique en (0,0) avec paramètre k (1 par défaut) et séparatrices le long des axes ; observez les quatre secteurs sur le disque et leur jonction avec le cercle à l’infini.',
        de: 'Hyperbolischer Sattel bei (0,0) mit Parameter k (Standardwert 1) und Separatrizen entlang der Achsen bis zum Kreis im Unendlichen.',
        it: 'Sella iperbolica in (0,0) con parametro k (predefinito 1) e separatrici lungo gli assi; osserva i quattro settori nel disco e l’incontro con il cerchio all’infinito.',
        ru: 'Гиперболическое седло в (0,0) с параметром k (по умолчанию 1) и сепаратрисами вдоль осей, выходящими на окружность на бесконечности.',
        bg: 'Хиперболично седло в (0,0) с параметър k (по подразбиране 1) и сепаратриси по осите, достигащи окръжността в безкрайност.',
        uk: 'Гіперболічне сідло в (0,0) з параметром k (типово 1) і сепаратрисами вздовж осей, що виходять на коло нескінченності.',
        ja: 'パラメータ k（既定値 1）を持つ (0,0) の双曲型鞍点。座標軸に沿うセパラトリクスが円板の4つの領域を分け、無限遠円に到達します。',
        'zh-Hans': '位于 (0,0)、带参数 k（默认 1）的双曲鞍点，沿坐标轴的分界线划分出圆盘上的四个区域并与无穷远圆相交。'
      },
      ref: 'Linear / P4 baseline'
    },
    vdp: {
      id: 'vdp',
      p: 'y',
      params: { mu: { min: 0.1, max: 3, step: 0.05, value: 1 } },
      q: 'mu*(1 - x*x)*y - x',
      mode: 'compact',
      label: {
        ca: 'Van der Pol',
        'pt-br': 'Van der Pol',
        es: 'Van der Pol',
        en: 'Van der Pol',
        fr: 'Van der Pol',
        de: 'Van der Pol',
        it: 'Van der Pol',
        ru: 'Ван дер Поль',
        bg: 'Ван дер Пол',
        uk: 'Ван дер Поль',
        ja: 'ファン・デル・ポール',
        'zh-Hans': '范德波尔'
      },
      guide: {
        ca: 'Oscil·lador no lineal amb cicle límit atractor; compareu les òrbites interiors i exteriors al cicle abans d’inspeccionar la frontera.',
        'pt-br': 'Oscilador não linear com ciclo limite atrator; compare órbitas internas e externas ao ciclo antes de inspecionar o bordo.',
        es: 'Oscilador no lineal con ciclo límite atractor; compare órbitas interiores y exteriores al ciclo antes de inspeccionar el borde.',
        en: 'Nonlinear oscillator with an attracting limit cycle; compare interior and exterior orbits against the cycle.',
        fr: 'Oscillateur non linéaire doté d’un cycle limite attractif ; comparez les orbites intérieures et extérieures au cycle avant d’examiner le bord.',
        de: 'Nichtlinearer Oszillator mit anziehendem Grenzzyklus; vergleichen Sie innere und äußere Orbits mit dem Zyklus, bevor Sie den Rand untersuchen.',
        it: 'Oscillatore non lineare con ciclo limite attrattivo; confronta le orbite interne ed esterne al ciclo prima di ispezionare il bordo.',
        ru: 'Нелинейный осциллятор с притягивающим предельным циклом; сравните внутренние и внешние орбиты относительно цикла перед анализом границы.',
        bg: 'Нелинеен осцилатор с привличащ граничен цикъл; сравнете вътрешните и външните орбити спрямо цикъла, преди да разгледате границата.',
        uk: 'Нелінійний осцилятор із притягальним граничним циклом; порівняйте внутрішні та зовнішні орбіти відносно циклу перед оглядом межі.',
        ja: '吸引的リミットサイクルを持つ非線形振動子。境界を観察する前に、サイクル内側と外側の軌道を比較してください。',
        'zh-Hans': '具有吸引极限环的非线性振子；在检视边界之前，请对比极限环内部与外部的轨道。'
      },
      ref: 'Classic polynomial ODE'
    }
  };

  window.RetratPresets = { PRESETS };
})();

if (typeof window !== "undefined" && window.RetratPresets && window.RetratPresets.PRESETS) {
  Object.assign(window.RetratPresets.PRESETS, {
    artes_fam4: {
      id: "artes_fam4", mode: "compact", p: "y",
      params: { d: { min: -1, max: 1, step: 0.05, value: 0.2 } },
      q: "d - 0.6*x - 0.15*y + 0.4*x*x + 0.2*x*y - 0.1*y*y",
      label: {
        ca: "Família IV (Artés et al., 2025)",
        "pt-br": "Família IV (Artés et al., 2025)",
        es: "Familia IV (Artés et al., 2025)",
        en: "Family IV (Artés et al., 2025)",
        fr: "Famille IV (Artés et al., 2025)",
        de: "Familie IV (Artés et al., 2025)",
        it: "Famiglia IV (Artés et al., 2025)",
        ru: "Семейство IV (Artés et al., 2025)",
        bg: "Семейство IV (Artés et al., 2025)",
        uk: "Сімейство IV (Artés et al., 2025)",
        ja: "族 IV (Artés et al., 2025)",
        "zh-Hans": "族 IV (Artés et al., 2025)"
      },
      guide: {
        ca: "Tall quadràtic de la Família IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, d per defecte 0.2) per provar la frontera de Poincaré i les separatrius.",
        "pt-br": "Recorte quadrático da Família IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, d padrão 0.2) para testar bordo de Poincaré e separatrizes.",
        es: "Corte cuadrático de la Familia IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, d por defecto 0.2) para analizar el borde de Poincaré y las separatrices.",
        en: "Quadratic Family IV slice (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, d default 0.2) for Poincaré boundary and separatrix checks.",
        fr: "Tranche quadratique de la Famille IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, d par défaut 0.2) pour tester le bord de Poincaré et les séparatrices.",
        de: "Quadratischer Schnitt der Familie IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, Standardwert d = 0.2) zur Prüfung von Poincaré-Rand und Separatrizen.",
        it: "Sezione quadratica della Famiglia IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, d predefinito 0.2) per verificare il bordo di Poincaré e le separatrici.",
        ru: "Квадратичный срез Семейства IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, по умолчанию d = 0.2) для проверки границы Пуанкаре и сепаратрис.",
        bg: "Квадратичен срез на Семейство IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, по подразбиране d = 0.2) за проверка на границата на Поанкаре и сепаратрисите.",
        uk: "Квадратичний зріз Сімейства IV (dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2, типово d = 0.2) для перевірки межі Пуанкаре та сепаратрис.",
        ja: "族 IV の2次系スライス（dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2、既定値 d = 0.2）。ポアンカレ境界とセパラトリクスの検証用です。",
        "zh-Hans": "族 IV 的二次系统切片（dot x = y, dot y = d + ax + by + l x^2 + m xy + n y^2，默认 d = 0.2），用于检验庞加莱边界与分界线。"
      },
      ref: "Artes, Cairo & Llibre (2025), doi:10.1007/s12346-025-01227-9"
    },
    rayleigh_2026: {
      id: "rayleigh_2026", mode: "compact", params: { eps: { min: 0, max: 2, step: 0.05, value: 0.4 } },
      p: "y",
      q: "-x - eps*(y^3/3 - y)",
      label: {
        ca: "Oscil·lador de Rayleigh",
        "pt-br": "Oscilador de Rayleigh",
        es: "Oscilador de Rayleigh",
        en: "Rayleigh oscillator",
        fr: "Oscillateur de Rayleigh",
        de: "Rayleigh-Oszillator",
        it: "Oscillatore di Rayleigh",
        ru: "Осциллятор Рэлея",
        bg: "Осцилатор на Рейли",
        uk: "Осцилятор Релея",
        ja: "レイリー振動子",
        "zh-Hans": "瑞利振子"
      },
      guide: {
        ca: "Comparació directa amb Van der Pol al disc de Poincaré amb cicle límit i dinàmica a l’infinit.",
        "pt-br": "Comparação direta com Van der Pol no disco de Poincaré com ciclo limite e dinâmica no infinito.",
        es: "Comparación directa con Van der Pol en el disco de Poincaré con ciclo límite y dinámica en el infinito.",
        en: "Direct comparison with Van der Pol on the Poincaré disk with limit cycle and infinity behavior.",
        fr: "Comparaison directe avec Van der Pol sur le disque de Poincaré, avec cycle limite et dynamique à l’infini.",
        de: "Direkter Vergleich mit Van der Pol auf der Poincaré-Kreisscheibe mit Grenzzyklus und Dynamik im Unendlichen.",
        it: "Confronto diretto con Van der Pol sul disco di Poincaré con ciclo limite e dinamica all’infinito.",
        ru: "Прямое сравнение с осциллятором Ван дер Поля на диске Пуанкаре с предельным циклом и динамикой на бесконечности.",
        bg: "Пряко сравнение с Ван дер Пол върху диска на Поанкаре с граничен цикъл и динамика в безкрайност.",
        uk: "Пряме порівняння з осцилятором Ван дер Поля на диску Пуанкаре з граничним циклом і динамікою на нескінченності.",
        ja: "ポアンカレ円板上でファン・デル・ポール系と直接比較するための系。リミットサイクルと無限遠の力学を観察できます。",
        "zh-Hans": "在庞加莱圆盘上与范德波尔系统直接对比，展示极限环及无穷远处的动力学行为。"
      },
      ref: "Rayleigh (1877) / Liénard–Rayleigh planar form"
    }
  });
}

if (typeof window !== "undefined" && window.RetratPresets && window.RetratPresets.PRESETS) {
  Object.assign(window.RetratPresets.PRESETS, {
    rezende_snsn: {
      id: "rezende_snsn", mode: "compact", params: { mu: { min: -1, max: 1, step: 0.05, value: 0 } },
      p: "x*x + 0.5*x*y - 0.3*y*y",
      q: "y - 0.4*x*x + 0.2*x*y + 0.3*y*y + mu",
      label: {
        ca: "Sella-node sn(2) (Artés, Rezende & Oliveira, 2014)",
        "pt-br": "Sela-nó sn(2) (Artés, Rezende & Oliveira, 2014)",
        es: "Silla-nodo sn(2) (Artés, Rezende & Oliveira, 2014)",
        en: "Saddle-node sn(2) (Artés, Rezende & Oliveira, 2014)",
        fr: "Col-nœud sn(2) (Artés, Rezende & Oliveira, 2014)",
        de: "Sattelknoten sn(2) (Artés, Rezende & Oliveira, 2014)",
        it: "Sella-nodo sn(2) (Artés, Rezende & Oliveira, 2014)",
        ru: "Седло-узел sn(2) (Artés, Rezende & Oliveira, 2014)",
        bg: "Седло-възел sn(2) (Artés, Rezende & Oliveira, 2014)",
        uk: "Сідло-вузол sn(2) (Artés, Rezende & Oliveira, 2014)",
        ja: "サドルノード sn(2) (Artés, Rezende & Oliveira, 2014)",
        "zh-Hans": "鞍结点 sn(2) (Artés, Rezende & Oliveira, 2014)"
      },
      guide: {
        ca: "Sistema quadràtic amb sella-node doble semi-elemental sn(2) a l’origen (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) i comportament degenerat a la frontera de Poincaré.",
        "pt-br": "Sistema quadrático com sela-nó dupla semi-elementar sn(2) na origem (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) e comportamento degenerado no bordo de Poincaré.",
        es: "Sistema cuadrático con silla-nodo doble semi-elemental sn(2) en el origen (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) y comportamiento degenerado en el borde de Poincaré.",
        en: "Quadratic system with a semi-elementary double saddle-node sn(2) at the origin (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) and degenerate behavior at the Poincaré boundary.",
        fr: "Système quadratique présentant un col-nœud double semi-élémentaire sn(2) à l’origine (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) et un comportement dégénéré au bord de Poincaré.",
        de: "Quadratisches System mit einem semi-elementaren doppelten Sattelknoten sn(2) im Ursprung (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) und entartetem Verhalten am Poincaré-Rand.",
        it: "Sistema quadratico con una sella-nodo doppia semi-elementare sn(2) nell’origine (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) e comportamento degenere sul bordo di Poincaré.",
        ru: "Квадратичная система с полуэлементарным двойным седло-узлом sn(2) в начале координат (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) и вырожденным поведением на границе Пуанкаре.",
        bg: "Квадратична система с полуелементарен двоен седло-възел sn(2) в началото (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) и изродено поведение на границата на Поанкаре.",
        uk: "Квадратична система з напівелементарним подвійним сідло-вузлом sn(2) у початку координат (dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2) і виродженою поведінкою на межі Пуанкаре.",
        ja: "原点に半初等二重サドルノード sn(2) を持つ2次系（dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2）で、ポアンカレ境界に退化挙動が現れます。",
        "zh-Hans": "原点处具有半初等二重鞍结点 sn(2) 的二次系统（dot x = g x^2 + 2h xy + k y^2, dot y = y + l x^2 + 2m xy + n y^2），在庞加莱边界处呈现退化行为。"
      },
      ref: "Artés, Rezende & Oliveira (2014), Int. J. Bifurcation and Chaos"
    },
    center: {
      id: "center",
      mode: "compact",
      params: {},
      p: "y",
      q: "-x",
      label: {
        ca: "Centre lineal (oscil·lador harmònic)",
        "pt-br": "Centro linear (oscilador harmônico)",
        es: "Centro lineal (oscilador armónico)",
        en: "Linear center (harmonic oscillator)",
        fr: "Centre linéaire (oscillateur harmonique)",
        de: "Lineares Zentrum (harmonischer Oszillator)",
        it: "Centro lineare (oscillatore armonico)",
        ru: "Линейный центр (гармонический осциллятор)",
        bg: "Линеен център (хармоничен осцилатор)",
        uk: "Лінійний центр (гармонійний осцилятор)",
        ja: "線形中心（調和振動子）",
        "zh-Hans": "线性中心（谐振子）"
      },
      guide: {
        ca: "Equilibri conservatiu amb traç zero i determinant positiu; al disc de Poincaré les òrbites finites són cercles concèntrics i l’infinit és invariant.",
        "pt-br": "Equilíbrio conservativo com traço nulo e determinante positivo; no disco de Poincaré as órbitas finitas são concêntricas e o infinito é invariante.",
        es: "Equilibrio conservativo con traza nula y determinante positivo; en el disco de Poincaré las órbitas finitas son concéntricas y el infinito es invariante.",
        en: "Conservative equilibrium with zero trace and positive determinant; on the Poincaré disk finite orbits are closed loops and infinity is invariant.",
        fr: "Équilibre conservatif à trace nulle et déterminant positif ; sur le disque de Poincaré les orbites finies sont fermées et l’infini est invariant.",
        de: "Konservatives Gleichgewicht mit Spur null und positiver Determinante; auf der Poincaré-Scheibe sind endliche Orbits geschlossen und Unendlich ist invariant.",
        it: "Equilibrio conservativo con traccia nulla e determinante positivo; sul disco di Poincaré le orbite finite sono chiuse e l’infinito è invariante.",
        ru: "Консервативное равновесие с нулевым следом и положительным определителем; на диске Пуанкаре конечные орбиты замкнуты, а бесконечность инвариантна.",
        bg: "Консервативно равновесие с нулева следа и положителен детерминант; върху диска на Поанкаре крайните орбити са затворени и безкрайността е инвариантна.",
        uk: "Консервативна рівновага з нульовим слідом і додатним визначником; на диску Пуанкаре скінченні орбіти замкнені, а нескінченність інваріантна.",
        ja: "トレース0・行列式正の保存系平衡点。ポアンカレ円板上で有限軌道は閉曲線となり、無限遠は不変です。",
        "zh-Hans": "迹为零、行列式为正的保守平衡点；在庞加莱圆盘上有限轨道为闭曲线，无穷远边界不变。"
      },
      ref: "Perko (2001), Differential Equations and Dynamical Systems"
    },
    hopf: {
      id: "hopf",
      mode: "compact",
      params: { mu: { min: -1, max: 1, step: 0.05, value: 0.3 } },
      p: "mu*x - y - x*(x^2 + y^2)",
      q: "x + mu*y - y*(x^2 + y^2)",
      label: {
        ca: "Bifurcació de Hopf (forma normal)",
        "pt-br": "Bifurcação de Hopf (forma normal)",
        es: "Bifurcación de Hopf (forma normal)",
        en: "Hopf bifurcation (normal form)",
        fr: "Bifurcation de Hopf (forme normale)",
        de: "Hopf-Bifurkation (Normalform)",
        it: "Biforcazione di Hopf (forma normale)",
        ru: "Бифуркация Хопфа (нормальная форма)",
        bg: "Бифуркация на Хопф (нормална форма)",
        uk: "Біфуркація Гопфа (нормальна форма)",
        ja: "ホップ分岐（標準形）",
        "zh-Hans": "霍普夫分岔（规范形）"
      },
      guide: {
        ca: "Forma normal cúbica: per mu <= 0 l’origen concentra l’estabilitat; per mu > 0 neix un cicle límit estable de radi sqrt(mu).",
        "pt-br": "Forma normal cúbica: para mu <= 0 a origem concentra a estabilidade; para mu > 0 surge um ciclo limite estável de raio sqrt(mu).",
        es: "Forma normal cúbica: para mu <= 0 el origen concentra la estabilidad; para mu > 0 surge un ciclo límite estable de radio sqrt(mu).",
        en: "Cubic normal form: for mu <= 0 the origin is attracting; for mu > 0 a stable limit cycle of radius sqrt(mu) bifurcates.",
        fr: "Forme normale cubique : pour mu <= 0 l’origine est attractive ; pour mu > 0 apparaît un cycle limite stable de rayon sqrt(mu).",
        de: "Kubische Normalform: für mu <= 0 ist der Ursprung anziehend; für mu > 0 entsteht ein stabiler Grenzzyklus vom Radius sqrt(mu).",
        it: "Forma normale cubica: per mu <= 0 l’origine è attrattiva; per mu > 0 nasce un ciclo limite stabile di raggio sqrt(mu).",
        ru: "Кубическая нормальная форма: при mu <= 0 начало координат устойчиво; при mu > 0 рождается устойчивый предельный цикл радиуса sqrt(mu).",
        bg: "Кубична нормална форма: при mu <= 0 началото е устойчиво; при mu > 0 се ражда устойчив граничен цикъл с радиус sqrt(mu).",
        uk: "Кубічна нормальна форма: при mu <= 0 початок координат стійкий; при mu > 0 народжується стійкий граничний цикл радіуса sqrt(mu).",
        ja: "3次標準形：mu <= 0 では原点が安定、mu > 0 では半径 sqrt(mu) の安定リミットサイクルが分岐します。",
        "zh-Hans": "三次规范形：当 mu <= 0 时原点稳定；当 mu > 0 时分岔出半径为 sqrt(mu) 的稳定极限环。"
      },
      ref: "Kuznetsov (2004), Elements of Applied Bifurcation Theory"
    },
    saddle_node: {
      id: "saddle_node",
      mode: "compact",
      params: { mu: { min: -1, max: 1, step: 0.05, value: 0.25 } },
      p: "mu - x^2",
      q: "-y",
      label: {
        ca: "Sella-node canònic",
        "pt-br": "Sela-nó canônico",
        es: "Silla-nodo canónico",
        en: "Canonical saddle-node",
        fr: "Col-nœud canonique",
        de: "Kanonischer Sattelknoten",
        it: "Sella-nodo canonico",
        ru: "Канонический седло-узел",
        bg: "Каноничен седло-възел",
        uk: "Канонічний сідло-вузол",
        ja: "標準サドルノード",
        "zh-Hans": "正则鞍结点"
      },
      guide: {
        ca: "Per mu > 0 hi ha dos equilibris sobre l’eix x que col·lideixen en mu = 0 i desapareixen per mu < 0.",
        "pt-br": "Para mu > 0 há dois equilíbrios no eixo x que colidem em mu = 0 e desaparecem para mu < 0.",
        es: "Para mu > 0 hay dos equilibrios en el eje x que colisionan en mu = 0 y desaparecen para mu < 0.",
        en: "For mu > 0 two equilibria on the x-axis collide at mu = 0 and vanish for mu < 0.",
        fr: "Pour mu > 0 deux équilibres sur l’axe des x entrent en collision en mu = 0 et disparaissent pour mu < 0.",
        de: "Für mu > 0 kollidieren zwei Gleichgewichte auf der x-Achse bei mu = 0 und verschwinden für mu < 0.",
        it: "Per mu > 0 due equilibri sull’asse x collidono a mu = 0 e scompaiono per mu < 0.",
        ru: "При mu > 0 два равновесия на оси x сталкиваются при mu = 0 и исчезают при mu < 0.",
        bg: "При mu > 0 две равновесия върху оста x се сблъскват при mu = 0 и изчезват при mu < 0.",
        uk: "За mu > 0 дві рівноваги на осі x стикаються при mu = 0 і зникають за mu < 0.",
        ja: "mu > 0 では x 軸上に2つの平衡点があり、mu = 0 で衝突して mu < 0 で消滅します。",
        "zh-Hans": "当 mu > 0 时 x 轴上有两个平衡点，在 mu = 0 处碰撞并在 mu < 0 时消失。"
      },
      ref: "Strogatz (2015), Nonlinear Dynamics and Chaos"
    },
    poly_infinity: {
      id: "poly_infinity",
      mode: "compact",
      params: { a: { min: -2, max: 2, step: 0.1, value: 1.0 } },
      p: "x^2 - y^2 - a*x",
      q: "2*x*y - a*y",
      label: {
        ca: "Quadràtic amb múltiples equilibris a l’infinit",
        "pt-br": "Quadrático com múltiplos equilíbrios no infinito",
        es: "Cuadrático con múltiples equilibrios en el infinito",
        en: "Quadratic with multiple equilibria at infinity",
        fr: "Quadratique à équilibres multiples à l’infini",
        de: "Quadratisch mit mehreren Gleichgewichten im Unendlichen",
        it: "Quadratico con equilibri multipli all’infinito",
        ru: "Квадратичная система с равновесиями на бесконечности",
        bg: "Квадратична система с равновесия в безкрайността",
        uk: "Квадратична система з рівновагами на нескінченності",
        ja: "無限遠に多重平衡点を持つ2次系",
        "zh-Hans": "无穷远处有多重平衡点的二次系统"
      },
      guide: {
        ca: "Camp quadràtic complexificat que posa a prova la detecció de singularitats finites i a la frontera del disc de Poincaré.",
        "pt-br": "Campo quadrático que estressa a detecção de singularidades finitas e na fronteira do disco de Poincaré.",
        es: "Campo cuadrático que estresa la detección de singularidades finitas y en el borde de Poincaré.",
        en: "Quadratic field stressing finite and Poincaré-boundary singularity detection.",
        fr: "Champ quadratique sollicitant la détection des singularités finies et au bord de Poincaré.",
        de: "Quadratisches Feld zur Prüfung endlicher Singularitäten und des Poincaré-Rands.",
        it: "Campo quadratico che sollecita singolarità finite e bordo di Poincaré.",
        ru: "Квадратичное поле для проверки конечных особенностей и границы диска Пуанкаре.",
        bg: "Квадратично поле за проверка на крайни особености и границата на Поанкаре.",
        uk: "Квадратичне поле для перевірки скінченних особливостей і межі диска Пуанкаре.",
        ja: "有限およびポアンカレ境界の特異点検出とツールチップを検証する2次ベクトル場です。",
        "zh-Hans": "用于检验有限奇点与庞加莱边界奇点检测及提示框的二次向量场。"
      },
      ref: "Dumortier, Llibre & Artés (2006), Qualitative Theory of Planar Differential Systems"
    }
  });}
