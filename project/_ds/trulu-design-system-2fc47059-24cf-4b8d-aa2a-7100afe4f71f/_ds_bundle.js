/* @ds-bundle: {"format":4,"namespace":"TruluDesignSystem_2fc470","components":[{"name":"Confetti","sourcePath":"components/brand/Confetti.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"SquarePost","sourcePath":"ui_kits/social/SquarePost.jsx"},{"name":"StoryPost","sourcePath":"ui_kits/social/StoryPost.jsx"}],"sourceHashes":{"components/brand/Confetti.jsx":"488405f15f6f","components/brand/Logo.jsx":"f963ac57e644","components/core/Badge.jsx":"1e0446ae3f97","components/core/Button.jsx":"661f7e7a3e26","components/core/Eyebrow.jsx":"e6855c1c24ad","ui_kits/social/SquarePost.jsx":"7e827a3044bb","ui_kits/social/StoryPost.jsx":"b58a6ca9a5d9"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TruluDesignSystem_2fc470 = window.TruluDesignSystem_2fc470 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Confetti.jsx
try { (() => {
const PALETTE = ['#FF6B5C', '#FFB020', '#18C29C', '#7B6CF6', '#FF5DA2', '#29ABE2'];
const SHAPES = ['dot', 'ring', 'pill', 'plus', 'dot', 'dot'];

// Tiny deterministic PRNG so a given seed always scatters the same way.
function rng(seed) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
function Shape({
  kind,
  color,
  size
}) {
  if (kind === 'ring') {
    return /*#__PURE__*/React.createElement("span", {
      style: {
        width: size,
        height: size,
        borderRadius: '50%',
        border: `${Math.max(3, size / 5)}px solid ${color}`,
        display: 'block'
      }
    });
  }
  if (kind === 'pill') {
    return /*#__PURE__*/React.createElement("span", {
      style: {
        width: size * 1.8,
        height: size * 0.6,
        borderRadius: 999,
        background: color,
        display: 'block'
      }
    });
  }
  if (kind === 'plus') {
    return /*#__PURE__*/React.createElement("span", {
      style: {
        color,
        fontWeight: 800,
        fontSize: size * 1.5,
        lineHeight: 1,
        fontFamily: 'var(--font-display)'
      }
    }, "+");
  }
  return /*#__PURE__*/React.createElement("span", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: color,
      display: 'block'
    }
  });
}

/**
 * Decorative confetti scatter. Absolutely fills its (position:relative) parent.
 * Purely ornamental — pointer-events disabled.
 */
function Confetti({
  count = 14,
  seed = 7,
  palette = PALETTE,
  minSize = 12,
  maxSize = 34,
  opacity = 1,
  style = {}
}) {
  const rand = rng(seed);
  const items = Array.from({
    length: count
  }, (_, i) => {
    const kind = SHAPES[Math.floor(rand() * SHAPES.length)];
    const color = palette[Math.floor(rand() * palette.length)];
    const size = Math.round(minSize + rand() * (maxSize - minSize));
    return {
      key: i,
      kind,
      color,
      size,
      top: `${Math.round(rand() * 100)}%`,
      left: `${Math.round(rand() * 100)}%`,
      rot: Math.round((rand() - 0.5) * 80)
    };
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      pointerEvents: 'none',
      opacity,
      ...style
    }
  }, items.map(it => /*#__PURE__*/React.createElement("span", {
    key: it.key,
    style: {
      position: 'absolute',
      top: it.top,
      left: it.left,
      transform: `translate(-50%, -50%) rotate(${it.rot}deg)`
    }
  }, /*#__PURE__*/React.createElement(Shape, {
    kind: it.kind,
    color: it.color,
    size: it.size
  }))));
}
Object.assign(__ds_scope, { Confetti });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Confetti.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Trulu logo lockup. Renders the provided PNG asset.
 * Consumers must copy the logo asset into their project and pass its path via `src`.
 */
function Logo({
  variant = 'color',
  // 'color' | 'white'
  src,
  height = 40,
  alt = 'Trulu',
  style = {},
  ...rest
}) {
  // Default asset filenames shipped with the design system.
  const defaultSrc = variant === 'white' ? 'assets/logo/trulu-logo-white.png' : 'assets/logo/trulu-logo.png';
  return /*#__PURE__*/React.createElement("img", _extends({
    src: src || defaultSrc,
    alt: alt,
    style: {
      height,
      width: 'auto',
      display: 'block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  blue: {
    bg: 'var(--blue-100)',
    fg: 'var(--blue-700)'
  },
  cyan: {
    bg: '#D6F3FC',
    fg: '#0E7CB0'
  },
  coral: {
    bg: '#FFE3DF',
    fg: '#D6402F'
  },
  amber: {
    bg: '#FFEEC9',
    fg: '#9A6800'
  },
  green: {
    bg: '#D2F6EE',
    fg: '#0B7E66'
  },
  purple: {
    bg: '#E7E3FE',
    fg: '#5142C2'
  },
  pink: {
    bg: '#FFE0EE',
    fg: '#C72E76'
  },
  solid: {
    bg: 'var(--trulu-blue)',
    fg: 'var(--white)'
  }
};

/**
 * Small pill label/badge. Great for "Coming soon", tips counters, category tags.
 */
function Badge({
  children,
  tone = 'blue',
  // TONES keys
  dot = false,
  // leading status dot
  style = {},
  ...rest
}) {
  const t = TONES[tone] || TONES.blue;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 14,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      padding: '8px 16px',
      borderRadius: 'var(--radius-pill)',
      background: t.bg,
      color: t.fg,
      lineHeight: 1,
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: '50%',
      background: 'currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const BG = {
  primary: 'var(--trulu-blue)',
  cyan: 'var(--trulu-cyan)',
  coral: 'var(--coral)',
  amber: 'var(--amber)',
  green: 'var(--green)',
  purple: 'var(--purple)',
  pink: 'var(--pink)',
  dark: 'var(--ink)'
};
const SIZES = {
  sm: {
    fontSize: 15,
    padding: '10px 20px'
  },
  md: {
    fontSize: 18,
    padding: '14px 28px'
  },
  lg: {
    fontSize: 22,
    padding: '18px 38px'
  }
};

/**
 * Pill-shaped CTA button. Bold, friendly, scroll-stopping.
 */
function Button({
  children,
  variant = 'primary',
  // BG keys | 'white' | 'outline'
  size = 'md',
  pop = false,
  // accent drop-shadow for extra punch
  style = {},
  ...rest
}) {
  const sz = SIZES[size] || SIZES.md;
  let visual;
  if (variant === 'white') {
    visual = {
      background: 'var(--white)',
      color: 'var(--trulu-blue)'
    };
  } else if (variant === 'outline') {
    visual = {
      background: 'transparent',
      color: 'var(--trulu-blue)',
      boxShadow: 'inset 0 0 0 2px var(--trulu-blue)'
    };
  } else {
    visual = {
      background: BG[variant] || BG.primary,
      color: 'var(--white)'
    };
  }
  return /*#__PURE__*/React.createElement("button", _extends({
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      border: 'none',
      borderRadius: 'var(--radius-pill)',
      cursor: 'pointer',
      lineHeight: 1,
      letterSpacing: '-0.01em',
      transition: 'transform var(--dur-fast) var(--ease-bounce), filter var(--dur-fast) ease',
      ...sz,
      ...visual,
      ...(pop ? {
        boxShadow: 'var(--shadow-pop)'
      } : {}),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Uppercase, wide-tracked eyebrow label that sits above headlines.
 */
function Eyebrow({
  children,
  color = 'var(--trulu-blue)',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 14,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color,
      display: 'inline-block',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/SquarePost.jsx
try { (() => {
/**
 * 1080×1080 square feed post. Renders at true size — scale the wrapper to fit.
 * Pass `logoSrc` pointing at your copied logo assets.
 */
function SquarePost({
  variant = 'light',
  // 'light' | 'gradient'
  accent = 'var(--coral)',
  eyebrow = 'HR, simplified',
  headline,
  // ReactNode
  sub,
  // ReactNode
  badge = 'Coming soon',
  handle = '@trytrulu',
  seed = 4,
  logoSrc = 'assets/logo/trulu-logo.png',
  logoSrcWhite = 'assets/logo/trulu-logo-white.png'
}) {
  const gradient = variant === 'gradient';
  const onDark = gradient;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1080,
      height: 1080,
      overflow: 'hidden',
      background: gradient ? 'var(--grad-brand)' : 'var(--white)',
      fontFamily: 'var(--font-display)',
      display: 'flex',
      flexDirection: 'column',
      padding: 'var(--post-pad-square)',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Confetti, {
    count: 13,
    seed: seed,
    opacity: gradient ? 0.9 : 1,
    palette: gradient ? ['#FFFFFF', '#FFB020', '#FF6B5C', '#FF5DA2'] : undefined
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: onDark ? 'white' : 'color',
    height: 54,
    src: onDark ? logoSrcWhite : logoSrc
  }), /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: onDark ? 'solid' : 'coral',
    dot: true,
    style: onDark ? {
      background: 'rgba(255,255,255,0.18)',
      color: '#fff',
      backdropFilter: 'blur(6px)'
    } : {}
  }, badge)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    color: onDark ? 'rgba(255,255,255,0.85)' : accent
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontWeight: 800,
      fontSize: 96,
      lineHeight: 0.98,
      letterSpacing: '-0.03em',
      color: onDark ? '#fff' : 'var(--ink)',
      textWrap: 'balance'
    }
  }, headline), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 0 0',
      fontSize: 32,
      fontWeight: 500,
      lineHeight: 1.4,
      maxWidth: 760,
      color: onDark ? 'rgba(255,255,255,0.92)' : 'var(--text-body)'
    }
  }, sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 14,
      height: 14,
      borderRadius: '50%',
      background: accent
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      color: onDark ? '#fff' : 'var(--ink)'
    }
  }, handle)));
}
Object.assign(__ds_scope, { SquarePost });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/SquarePost.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/StoryPost.jsx
try { (() => {
/**
 * 1080×1920 vertical Story / Reel post. Renders at true size — scale the wrapper to fit.
 */
function StoryPost({
  accent = 'var(--amber)',
  eyebrow = 'Payday facts',
  headline,
  // ReactNode
  sub,
  // ReactNode
  badge = 'Coming soon',
  cta = 'Join the waitlist',
  seed = 9,
  logoSrcWhite = 'assets/logo/trulu-logo-white.png'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1080,
      height: 1920,
      overflow: 'hidden',
      background: 'var(--grad-brand)',
      fontFamily: 'var(--font-display)',
      display: 'flex',
      flexDirection: 'column',
      padding: 'var(--post-pad-story)',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Confetti, {
    count: 20,
    seed: seed,
    palette: ['#FFFFFF', '#FFB020', '#FF6B5C', '#FF5DA2', '#7B6CF6']
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      justifyContent: 'center',
      paddingTop: 40
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "white",
    height: 64,
    src: logoSrcWhite
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      gap: 36,
      textAlign: 'center',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "solid",
    dot: true,
    style: {
      background: 'rgba(255,255,255,0.18)',
      color: '#fff',
      fontSize: 22,
      padding: '14px 26px'
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontWeight: 800,
      fontSize: 132,
      lineHeight: 0.98,
      letterSpacing: '-0.03em',
      color: '#fff',
      textWrap: 'balance'
    }
  }, headline), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 40,
      fontWeight: 500,
      lineHeight: 1.4,
      maxWidth: 800,
      color: 'rgba(255,255,255,0.92)'
    }
  }, sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 28,
      paddingBottom: 30
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 14,
      background: '#fff',
      color: 'var(--trulu-blue)',
      fontWeight: 700,
      fontSize: 38,
      padding: '26px 56px',
      borderRadius: 999,
      boxShadow: 'var(--shadow-lg)'
    }
  }, cta, " \u2192"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 30,
      fontWeight: 700,
      color: 'rgba(255,255,255,0.9)'
    }
  }, badge, " \xB7 @trytrulu")));
}
Object.assign(__ds_scope, { StoryPost });
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/StoryPost.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Confetti = __ds_scope.Confetti;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.SquarePost = __ds_scope.SquarePost;

__ds_ns.StoryPost = __ds_scope.StoryPost;

})();
