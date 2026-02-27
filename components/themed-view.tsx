import { View, type ViewProps } from 'react-native';
import { cssInterop } from 'react-native-css-interop';

import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  className?: string;
};

function ThemedViewBase({
  style,
  lightColor,
  darkColor,
  className: _className,
  ...otherProps
}: ThemedViewProps) {
  const backgroundColor = useThemeColor({ light: lightColor, dark: darkColor }, 'background');

  return <View style={[{ backgroundColor }, style]} {...otherProps} />;
}

export const ThemedView = cssInterop(ThemedViewBase, { className: 'style' });
