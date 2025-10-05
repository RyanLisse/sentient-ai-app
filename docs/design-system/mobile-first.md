# Mobile-First Design System

## Philosophy

Mobile-first design means designing for the smallest screen first, then progressively enhancing the experience for larger screens. This ensures:

1. **Performance**: Optimized for mobile networks
2. **Accessibility**: Touch-friendly interfaces
3. **Focus**: Prioritize essential features
4. **Progressive Enhancement**: Add complexity for capable devices

## Design Tokens

### Breakpoints

```typescript
export const breakpoints = {
  xs: '320px',   // Small phones (iPhone SE)
  sm: '375px',   // Standard phones (iPhone 12/13)
  md: '768px',   // Tablets (iPad Mini)
  lg: '1024px',  // Desktop
  xl: '1440px',  // Large screens
  '2xl': '1920px' // Extra large screens
} as const;
```

### Spacing Scale

Mobile-optimized 4px base unit:

```typescript
export const spacing = {
  0: '0',
  1: '0.25rem',  // 4px - Tight spacing
  2: '0.5rem',   // 8px - Compact
  3: '0.75rem',  // 12px - Comfortable
  4: '1rem',     // 16px - Standard
  5: '1.25rem',  // 20px - Relaxed
  6: '1.5rem',   // 24px - Spacious
  8: '2rem',     // 32px - Large
  10: '2.5rem',  // 40px - Extra large
  12: '3rem',    // 48px - Huge
  16: '4rem',    // 64px - Massive
} as const;
```

### Touch Targets

WCAG 2.5.5 Level AAA compliance:

```typescript
export const touchTargets = {
  minimum: '44px',    // iOS Human Interface Guidelines
  comfortable: '48px', // Material Design
  spacious: '56px',   // Large touch target
} as const;
```

## Component Patterns

### Mobile-First Component Structure

```tsx
// Start with mobile layout
export function MeditationCard({ session }: Props) {
  return (
    <div className="
      /* Mobile (default) */
      flex flex-col p-4 gap-3

      /* Tablet (768px+) */
      md:flex-row md:p-6 md:gap-4

      /* Desktop (1024px+) */
      lg:p-8 lg:gap-6

      /* Large Desktop (1440px+) */
      xl:max-w-6xl xl:mx-auto
    ">
      {/* Content */}
    </div>
  );
}
```

### Responsive Typography

```tsx
// Typography scale adapts to screen size
<h1 className="
  text-2xl     /* Mobile: 24px */
  md:text-3xl  /* Tablet: 30px */
  lg:text-4xl  /* Desktop: 36px */
  xl:text-5xl  /* Large: 48px */
  font-bold
">
  Welcome to Serenity
</h1>

<p className="
  text-sm      /* Mobile: 14px */
  md:text-base /* Tablet: 16px */
  lg:text-lg   /* Desktop: 18px */
  leading-relaxed
">
  Your meditation journey starts here
</p>
```

### Touch-Optimized Controls

```tsx
export function TouchControls() {
  return (
    <div className="
      /* Mobile: Full width buttons */
      flex flex-col gap-3 px-4

      /* Tablet: Side-by-side */
      md:flex-row md:justify-center md:gap-4

      /* Desktop: Compact layout */
      lg:gap-6
    ">
      {/* Minimum 44x44px touch targets */}
      <Button
        size="lg"
        className="
          h-12 w-full    /* Mobile: 48px height, full width */
          md:h-11 md:w-auto /* Tablet: 44px height, auto width */
          lg:h-10        /* Desktop: 40px height */
        "
      >
        Start Meditation
      </Button>
    </div>
  );
}
```

## Navigation Patterns

### Mobile Navigation

```tsx
// Bottom navigation for mobile
export function MobileNav() {
  return (
    <nav className="
      md:hidden /* Hide on tablet+ */
      fixed bottom-0 left-0 right-0
      bg-background border-t
      h-16 /* 64px height */
    ">
      <div className="
        flex items-center justify-around
        h-full px-2
      ">
        {navItems.map(item => (
          <NavButton
            key={item.id}
            icon={item.icon}
            label={item.label}
            className="
              flex-1 h-full
              min-w-[44px] /* Touch target */
            "
          />
        ))}
      </div>
    </nav>
  );
}
```

### Tablet/Desktop Navigation

```tsx
// Side navigation for larger screens
export function DesktopNav() {
  return (
    <nav className="
      hidden md:flex /* Show on tablet+ */
      flex-col
      w-64 /* Fixed width sidebar */
      lg:w-72
      xl:w-80
      h-screen
      border-r
    ">
      {/* Navigation content */}
    </nav>
  );
}
```

## Layout Patterns

### Mobile-First Grid

```tsx
export function FeatureGrid() {
  return (
    <div className="
      /* Mobile: Single column */
      grid grid-cols-1 gap-4 p-4

      /* Tablet: 2 columns */
      md:grid-cols-2 md:gap-6 md:p-6

      /* Desktop: 3 columns */
      lg:grid-cols-3 lg:gap-8 lg:p-8

      /* Large Desktop: 4 columns */
      xl:grid-cols-4

      /* Max width container */
      max-w-7xl mx-auto
    ">
      {features.map(feature => (
        <FeatureCard key={feature.id} {...feature} />
      ))}
    </div>
  );
}
```

### Responsive Container

```tsx
export function Container({ children }: Props) {
  return (
    <div className="
      /* Mobile: Full width with padding */
      w-full px-4

      /* Tablet: Increase padding */
      md:px-6

      /* Desktop: Add horizontal margin */
      lg:px-8

      /* Large Desktop: Max width with auto margins */
      xl:max-w-7xl xl:mx-auto xl:px-12
    ">
      {children}
    </div>
  );
}
```

## Mobile-Specific Features

### Pull-to-Refresh

```tsx
export function usePullToRefresh(onRefresh: () => Promise<void>) {
  const [isPulling, setIsPulling] = useState(false);

  useEffect(() => {
    let startY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].pageY;
    };

    const handleTouchMove = async (e: TouchEvent) => {
      const y = e.touches[0].pageY;
      const diff = y - startY;

      if (diff > 100 && window.scrollY === 0) {
        setIsPulling(true);
        await onRefresh();
        setIsPulling(false);
      }
    };

    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchmove', handleTouchMove);

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, [onRefresh]);

  return isPulling;
}
```

### Swipe Gestures

```tsx
export function SwipeableCard({ onSwipeLeft, onSwipeRight }: Props) {
  const handlers = useSwipeable({
    onSwipedLeft: onSwipeLeft,
    onSwipedRight: onSwipeRight,
    trackMouse: false, // Touch only
    delta: 50, // Minimum swipe distance
  });

  return (
    <div {...handlers} className="touch-pan-y">
      {/* Card content */}
    </div>
  );
}
```

## Performance Optimizations

### Lazy Loading for Mobile

```tsx
// Load heavy components only when needed
const MeditationPlayer = lazy(() =>
  import(
    /* webpackChunkName: "meditation-player" */
    '@/features/meditation-session/MeditationPlayer'
  )
);

// Mobile-optimized loading state
function MobileLoadingState() {
  return (
    <div className="flex items-center justify-center h-screen">
      <Skeleton className="w-full h-64 mx-4" />
    </div>
  );
}
```

### Image Optimization

```tsx
export function ResponsiveImage({ src, alt }: Props) {
  return (
    <picture>
      {/* Mobile: Small, optimized image */}
      <source
        media="(max-width: 768px)"
        srcSet={`${src}?w=375&q=75 1x, ${src}?w=750&q=75 2x`}
      />

      {/* Tablet: Medium image */}
      <source
        media="(max-width: 1024px)"
        srcSet={`${src}?w=768&q=80 1x, ${src}?w=1536&q=80 2x`}
      />

      {/* Desktop: Full quality */}
      <img
        src={`${src}?w=1920&q=90`}
        alt={alt}
        loading="lazy"
        className="w-full h-auto"
      />
    </picture>
  );
}
```

## Testing Mobile-First Designs

### Viewport Testing

```typescript
// Vitest test example
describe('MobileFirst Component', () => {
  it('renders mobile layout by default', () => {
    window.innerWidth = 375;
    render(<Component />);
    expect(screen.getByTestId('mobile-layout')).toBeInTheDocument();
  });

  it('renders tablet layout at md breakpoint', () => {
    window.innerWidth = 768;
    render(<Component />);
    expect(screen.getByTestId('tablet-layout')).toBeInTheDocument();
  });

  it('renders desktop layout at lg breakpoint', () => {
    window.innerWidth = 1024;
    render(<Component />);
    expect(screen.getByTestId('desktop-layout')).toBeInTheDocument();
  });
});
```

### Touch Event Testing

```typescript
import { fireEvent } from '@testing-library/react';

it('handles touch interactions', () => {
  const handleTap = vi.fn();
  render(<TouchButton onTap={handleTap} />);

  const button = screen.getByRole('button');

  // Simulate touch
  fireEvent.touchStart(button, {
    touches: [{ pageX: 0, pageY: 0 }],
  });

  fireEvent.touchEnd(button);

  expect(handleTap).toHaveBeenCalled();
});
```

## Accessibility Considerations

### Mobile Screen Readers

```tsx
// VoiceOver (iOS) / TalkBack (Android) support
<button
  className="p-3 min-w-[44px] min-h-[44px]"
  aria-label="Start meditation session"
  role="button"
  tabIndex={0}
>
  <PlayIcon aria-hidden="true" />
  <span className="sr-only">Start meditation</span>
</button>
```

### Focus Management

```tsx
// Trap focus in mobile modals
export function MobileModal({ isOpen, children }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);

  useFocusTrap(modalRef, isOpen);

  return (
    <div
      ref={modalRef}
      className={cn(
        'fixed inset-0 z-50',
        'flex items-end', // Mobile: Bottom sheet
        'md:items-center md:justify-center', // Tablet+: Centered
        isOpen ? 'block' : 'hidden'
      )}
    >
      {children}
    </div>
  );
}
```

## Progressive Web App Features

### Mobile App Experience

```typescript
// vite.config.ts PWA configuration
{
  manifest: {
    name: 'Serenity Meditation',
    short_name: 'Serenity',
    display: 'standalone', // Fullscreen app experience
    orientation: 'portrait', // Mobile-first orientation
    theme_color: '#8B5CF6',
    background_color: '#1F2937',
  }
}
```

### Offline Support

```tsx
// Service worker for offline meditation sessions
export function OfflineMeditation() {
  const isOffline = !navigator.onLine;

  if (isOffline) {
    return (
      <div className="p-4">
        <Alert>
          <AlertTitle>Offline Mode</AlertTitle>
          <AlertDescription>
            Your cached meditations are available
          </AlertDescription>
        </Alert>
        <CachedSessions />
      </div>
    );
  }

  return <OnlineMeditation />;
}
```

## Conclusion

Mobile-first design in Serenity ensures:
- Optimal performance on all devices
- Accessible touch interfaces
- Progressive enhancement
- Future-proof architecture

Start with mobile, enhance for larger screens, and always test on real devices.