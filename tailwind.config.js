module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Warm Champagne
        primary: {
          DEFAULT: "#D4AF8C", // warm-champagne
          50: "#FAF7F3", // warm-champagne-50
          100: "#F2EBE1", // warm-champagne-100
          200: "#E8D7C3", // warm-champagne-200
          300: "#DEC3A5", // warm-champagne-300
          400: "#D4AF8C", // warm-champagne-400
          500: "#C49B73", // warm-champagne-500
          600: "#B4875A", // warm-champagne-600
          700: "#9A7349", // warm-champagne-700
          800: "#805F38", // warm-champagne-800
          900: "#664B27", // warm-champagne-900
        },
        // Secondary Colors - Sage Green
        secondary: {
          DEFAULT: "#8B9A8C", // sage-green
          50: "#F4F6F4", // sage-green-50
          100: "#E8ECE9", // sage-green-100
          200: "#D1D9D2", // sage-green-200
          300: "#BAC6BC", // sage-green-300
          400: "#A3B3A5", // sage-green-400
          500: "#8B9A8C", // sage-green-500
          600: "#7A8A7B", // sage-green-600
          700: "#69796A", // sage-green-700
          800: "#586859", // sage-green-800
          900: "#475748", // sage-green-900
        },
        // Accent Colors - Rose Gold
        accent: {
          DEFAULT: "#B8860B", // rose-gold
          50: "#FDF9F0", // rose-gold-50
          100: "#FAF2E1", // rose-gold-100
          200: "#F5E5C3", // rose-gold-200
          300: "#F0D8A5", // rose-gold-300
          400: "#EBCB87", // rose-gold-400
          500: "#D4B76A", // rose-gold-500
          600: "#B8860B", // rose-gold-600
          700: "#9C7209", // rose-gold-700
          800: "#805E07", // rose-gold-800
          900: "#644A05", // rose-gold-900
        },
        // Background Colors
        background: "#FDFCFA", // warm-white
        surface: "#F7F5F2", // subtle-depth
        // Text Colors
        text: {
          primary: "#2C2C2C", // rich-charcoal
          secondary: "#6B6B6B", // clear-hierarchy
        },
        // Status Colors
        success: {
          DEFAULT: "#7A9471", // natural-green
          50: "#F3F6F2", // natural-green-50
          100: "#E7EDE5", // natural-green-100
          200: "#CFDBCB", // natural-green-200
          300: "#B7C9B1", // natural-green-300
          400: "#9FB797", // natural-green-400
          500: "#87A57D", // natural-green-500
          600: "#7A9471", // natural-green-600
          700: "#6D8365", // natural-green-700
          800: "#607259", // natural-green-800
          900: "#53614D", // natural-green-900
        },
        warning: {
          DEFAULT: "#C49B61", // warm-amber
          50: "#FBF7F1", // warm-amber-50
          100: "#F7EFE3", // warm-amber-100
          200: "#EFDFC7", // warm-amber-200
          300: "#E7CFAB", // warm-amber-300
          400: "#DFBF8F", // warm-amber-400
          500: "#D7AF73", // warm-amber-500
          600: "#C49B61", // warm-amber-600
          700: "#B1874F", // warm-amber-700
          800: "#9E733D", // warm-amber-800
          900: "#8B5F2B", // warm-amber-900
        },
        error: {
          DEFAULT: "#A67C7C", // muted-rose
          50: "#F6F2F2", // muted-rose-50
          100: "#EDE5E5", // muted-rose-100
          200: "#DBCBCB", // muted-rose-200
          300: "#C9B1B1", // muted-rose-300
          400: "#B79797", // muted-rose-400
          500: "#A67C7C", // muted-rose-500
          600: "#956F6F", // muted-rose-600
          700: "#846262", // muted-rose-700
          800: "#735555", // muted-rose-800
          900: "#624848", // muted-rose-900
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        accent: ['Italiana', 'cursive'],
        playfair: ['Playfair Display', 'serif'],
        inter: ['Inter', 'sans-serif'],
        italiana: ['Italiana', 'cursive'],
      },
      fontSize: {
        'display-xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-lg': ['3.75rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['2.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        'sanctuary': '0 4px 20px rgba(0, 0, 0, 0.08)',
        'sanctuary-soft': '0 2px 10px rgba(0, 0, 0, 0.06)',
        'sanctuary-gentle': '0 1px 6px rgba(0, 0, 0, 0.04)',
        'sanctuary-hover': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'gentle-bounce': 'gentleBounce 0.6s ease-out',
        'sanctuary-pulse': 'sanctuaryPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gentleBounce: {
          '0%, 20%, 53%, 80%, 100%': { transform: 'translateY(0)' },
          '40%, 43%': { transform: 'translateY(-5px)' },
          '70%': { transform: 'translateY(-2px)' },
          '90%': { transform: 'translateY(-1px)' },
        },
        sanctuaryPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
      },
      transitionDuration: {
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        'sanctuary': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      backdropBlur: {
        'sanctuary': '20px',
      },
      letterSpacing: {
        'luxury': '0.05em',
      },
    },
  },
  plugins: [],
}