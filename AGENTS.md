# AGENTS.md

This file provides guidance to agentic coding assistants working with this React Native/Expo mobile banking codebase.

## Build & Development Commands

```bash
npm install          # Install dependencies
npm start            # Start Expo dev server
npm run android      # Run on Android emulator/device
npm run ios          # Run on iOS simulator/device
npm run web          # Run in web browser
```

**No linting or testing is currently configured.** Before making changes, check if these are added in package.json.

## Code Style Guidelines

### Import Organization
```tsx
// 1. React imports
import React, { useState, useEffect } from 'react';

// 2. React Native imports
import { View, Text, TouchableOpacity, ScrollView, TextInputProps } from 'react-native';

// 3. Internal component imports
import { Header, Input, Button } from '../../components';

// 4. Theme imports
import { useTheme } from '../theme';
import { typography, spacing, borderRadius } from '../theme/spacing';

// 5. External libraries
import { Ionicons } from '@expo/vector-icons';
```

### TypeScript & Types
- Use `interface` for component props, extending native types when needed
- Example: `interface InputProps extends Omit<TextInputProps, 'style' | 'onChange'>`
- Type children explicitly: `({ children }: { children: ReactNode }) => ...`
- Use `as const` for union types: `type ThemeKey = 'light' | 'dark' | 'midnight'`

### Naming Conventions
- **Components**: PascalCase (e.g., `Button`, `TransferFormScreen`, `DashboardScreen`)
- **Files**: PascalCase matching component name (e.g., `Button.tsx`, `TransferFormScreen.tsx`)
- **Props**: camelCase (e.g., `onPress`, `onChange`, `isDisabled`)
- **State**: camelCase setters prefix with set (e.g., `destination`, `setDestination`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `THEME_STORAGE_KEY`, `BASE_URL`)
- **Variables**: camelCase

### Component Structure
```tsx
// 1. Import statements (organized as above)

// 2. Interface definition
interface ComponentNameProps {
    onBack: () => void;
    onContinue: (data: string) => void;
}

// 3. Component declaration with destructured props
export const ComponentName = ({ onBack, onContinue }: ComponentNameProps) => {
    const { theme } = useTheme();
    const [state, setState] = useState('');

    // 4. Helper functions (local handlers)
    const handleSubmit = () => {
        onContinue(state);
    };

    // 5. Render
    return (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
            {/* Component content */}
        </View>
    );
};
```

### Styling & Theming
- **ALWAYS** use theme values instead of hardcoded colors
- Import design tokens from theme/spacing: `spacing`, `borderRadius`, `typography`
- Use `useTheme()` hook to access theme colors: `const { theme } = useTheme()`
- Common pattern: `backgroundColor: theme.bg`, `color: theme.text`
- Spacing tokens: `spacing.xs(4)`, `spacing.sm(8)`, `spacing.md(12)`, `spacing.base(16)`, `spacing.lg(20)`, `spacing.xl(24)`
- Border radius: `borderRadius.sm(8)`, `borderRadius.md(12)`, `borderRadius.lg(14)`, `borderRadius.xl(16)`
- Typography: `typography.fontSize.md`, `typography.fontWeight.semibold`

### Reusable UI Components
- `FeaturedCard` for primary surface containers
- `FeaturedCardRow` for icon/title/subtitle rows with optional chevron
- `FilterChip` for selection pills and filters
- `Badge` for small tags like "Verified" or "Bakong"
- `InfoCallout` for inline notices and helper text blocks
- `Skeleton` for loading placeholders

### Haptics
- Primary `Button` provides built-in light haptic feedback (no extra call needed)
- For `TouchableOpacity` interactions, use `triggerLightHaptic()` from `src/utils/haptics.ts`

### State Management Patterns
- Local `useState` for form fields and UI state
- No global state store (Zustand available but unused)
- ThemeContext for global theme preference (persisted in AsyncStorage)
- Navigation callbacks as props for flow control (onBack, onContinue, onSelect, onConfirm)

### Error Handling
- Minimal error handling currently exists
- Use try-catch with `console.log` for async operations (e.g., AsyncStorage)
- No explicit error boundaries or error UI components

### Navigation Patterns
- Stack navigators for feature flows (AuthStack, ActivationStack, TransferStack, PaymentStack)
- Bottom tabs for main app navigation (Home, Transfer, QR Pay, Payments, More)
- Pass navigation callbacks as props: `onBack={() => navigation.goBack()}`
- Use `navigation.navigate('ScreenName', { param })` for forwarding data
- Reset navigation on flow completion: `navigation.reset({ index: 0, routes: [{ name: 'Screen' }] })`
- Screen options: `headerShown: false`, `cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS`

### Conditional Rendering
- Use short-circuit evaluation: `{condition && <Component />}`
- Use ternary operator for two branches: `{condition ? <A /> : <B />}`
- Early returns for complex conditional logic

### File Organization
- `src/screens/` - Feature-first organization (auth/, transfer/, payments/, qr/, home/, settings/)
- `src/components/` - Shared reusable components
- `src/theme/` - Design system (colors.ts, spacing.ts, typography.ts, index.tsx with ThemeProvider)
- `App.tsx` - All navigator definitions and navigation logic

### Key Architectural Principles
- Screens compose shared components and handle their own local state
- No centralized state store for application data
- Theme-aware design with 3 themes: light, dark, midnight
- Primary brand color: `#2D6F54` (teal green)
- Feature-first screen organization with dedicated stack navigators per feature

### When Working on This Codebase
1. Always use theme colors and design tokens - never hardcode colors
2. Follow the navigation callback pattern (onBack, onContinue, etc.)
3. Use shared components (Button, Input, Header, PINPad, etc.) when possible
4. Match existing formatting and indentation (4 spaces)
5. Type all props with interfaces
6. Use proper import organization
