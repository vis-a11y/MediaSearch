/\*\*

- Tailwind CSS Utilities Reference
- Quick reference for custom utilities and classes
  \*/

// ============================================
// BUTTON VARIANTS
// ============================================
// btn-primary - Blue gradient button with hover effects
// btn-secondary - Gray button with dark background
// btn-accent - Purple button for accent actions

// Usage: <button className='btn-primary'>Click me</button>

// ============================================
// CARD COMPONENTS
// ============================================
// card - Base card with shadow and rounded corners
// card-hover - Card with scale and lift effects on hover

// Usage: <div className='card'>Content here</div>

// ============================================
// INPUT FIELDS
// ============================================
// input-base - Styled input with focus states and border

// Usage: <input className='input-base' type='text' />

// ============================================
// TEXT ELEMENTS
// ============================================
// heading-1 - Large 5xl bold heading
// heading-2 - 4xl bold heading
// heading-3 - 3xl bold heading
// text-gradient - Gradient text effect

// Usage: <h1 className='heading-1'>Title</h1>

// ============================================
// ANIMATIONS
// ============================================
// animate-fadeIn - Fade in 0.5s
// animate-fadeOut - Fade out 0.5s
// animate-slideIn - Slide in from left
// animate-slideUp - Slide up from bottom
// animate-slideDown - Slide down from top
// animate-pulse - Gentle pulsing
// animate-bounce - Bouncing effect
// animate-shimmer - Flickering effect
// animate-glow - Glowing effect
// animate-cardHover - Card lift effect
// animate-buttonPulse- Button pulse effect

// Usage: <div className='animate-fadeIn'>Content</div>

// ============================================
// TRANSITIONS
// ============================================
// transition-base - 0.3s default transition
// transition-fast - 0.15s quick transition
// transition-slow - 0.5s slow transition

// Usage: <div className='transition-base hover:scale-105'>Hover me</div>

// ============================================
// GLASS MORPHISM
// ============================================
// glass - Light glass effect with blur
// glass-dark - Dark glass effect with blur

// Usage: <div className='glass'>Glassmorphic content</div>

// ============================================
// EFFECTS & UTILITIES
// ============================================
// gradient-text - Gradient text animation
// shadow-glow - Glowing shadow with hover
// focus-ring - Accessible focus ring
// scrollbar-hide - Hide scrollbar while keeping scroll
// gradient-bg - Full gradient background
// gradient-overlay - Gradient overlay for images

// Usage: <div className='shadow-glow'>Glowing element</div>

// ============================================
// RESPONSIVE PREFIXES
// ============================================
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
// 2xl: 1536px

// Usage: <div className='text-sm md:text-base lg:text-lg'>Responsive text</div>

// ============================================
// DARK MODE PREFIXES
// ============================================
// dark: - Apply class in dark mode

// Usage: <div className='bg-white dark:bg-gray-900'>Dark mode support</div>

// ============================================
// COLOR PALETTE
// ============================================
// primary-_ - Blue (050-950): 0ea5e9 (500), 0369a1 (700)
// secondary-_ - Neutral (050-950): 64748b (500), 334155 (700)
// accent-_ - Purple (050-950): 8b5cf6 (500), 7c3aed (600)
// surface - Light, DEFAULT, dark, darker
// dark-_ - Additional dark tones

// Usage: <div className='bg-primary-500 text-white'>Blue background</div>

// ============================================
// TYPOGRAPHY
// ============================================
// font-sans - Default system font
// font-display - Display font (Plus Jakarta Sans)
// font-code - Monospace font (Fira Code)

// Text sizes: xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl, 7xl

// Usage: <p className='font-code text-sm'>Code text</p>

// ============================================
// SPACING
// ============================================
// Padding: p-0, p-1, p-2, ..., p-96
// Margin: m-0, m-1, m-2, ..., m-96
// Gap: gap-0, gap-1, gap-2, ..., gap-96

// Usage: <div className='p-6 md:p-10'>Content</div>

// ============================================
// ALIGNMENT & LAYOUT
// ============================================
// flex - Flexbox display
// grid - Grid display
// justify-_ - Horizontal alignment (start, center, end, between, around, evenly)
// items-_ - Vertical alignment (start, center, end, baseline)
// gap-\* - Space between items

// Usage: <div className='flex justify-between items-center gap-4'>Items</div>

// ============================================
// SIZING
// ============================================
// w-full, h-full - 100% width/height
// w-screen, h-screen - Viewport width/height
// w-_, h-_ - Specific sizes (1, 2, 4, 8, 16, 32, etc.)

// Usage: <div className='w-full md:w-1/2 h-screen'>Full height</div>

// ============================================
// BORDERS & SHADOWS
// ============================================
// border, border-t, border-b, border-l, border-r
// border-_ - Border color
// rounded - Border radius (sm, base, md, lg, xl, 2xl, 3xl, full)
// shadow-_ - Shadow depth (xs, sm, md, lg, xl, 2xl, glow, glow-lg)

// Usage: <div className='border-2 border-primary-500 rounded-lg shadow-lg'>Box</div>

// ============================================
// COMMON PATTERNS
// ============================================

// Center content
// <div className='flex justify-center items-center h-screen'>

// Responsive grid
// <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>

// Sticky header
// <header className='sticky top-0 z-50'>

// Mobile menu toggle
// <div className='hidden md:block'>Desktop content</div>
// <div className='md:hidden'>Mobile content</div>

// Gradient text
// <h1 className='text-gradient'>Gradient Title</h1>

// Loading spinner
// <div className='animate-spin'></div>

// Glass card
// <div className='glass rounded-2xl p-6'>

// ============================================
// ADVANCED COMBINATIONS
// ============================================

// Hover effects
// hover:scale-105, hover:shadow-lg, hover:text-primary-500

// Focus states
// focus:outline-none, focus:ring-2, focus:ring-primary-500

// Active states
// active:scale-95, active:shadow-md

// Group effects
// group:hover:scale-105

// Disabled states
// disabled:opacity-50, disabled:cursor-not-allowed

// ============================================
// BREAKPOINT EXAMPLES
// ============================================

// Full responsive example:
// className='
// text-base md:text-lg lg:text-xl
// px-4 md:px-8 lg:px-16
// grid-cols-1 md:grid-cols-2 lg:grid-cols-3
// flex-col md:flex-row
// gap-3 md:gap-6
// '
