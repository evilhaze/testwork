import * as React from 'react';
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'react-native-css-interop';

const StyledSafeAreaView = cssInterop(SafeAreaView, { className: 'style' });

type AppRoute = '/' | '/meditations' | '/ai-mood';

function NavButton({ label, to }: { label: string; to: AppRoute }) {
  return (
    <Pressable
      className="rounded-xl bg-black px-4 py-3"
      onPress={() => {
        router.push(to);
      }}>
      <Text className="text-base font-semibold text-white">{label}</Text>
    </Pressable>
  );
}

export default function PaywallScreen() {
  return (
    <StyledSafeAreaView className="flex-1 bg-white px-6 py-6">
      <View className="gap-2">
        <Text className="text-3xl font-bold">Paywall</Text>
        <Text className="text-base text-neutral-600">Placeholder screen.</Text>
      </View>

      <View className="mt-8 gap-3">
        <NavButton label="Go to Meditations" to="/meditations" />
        <NavButton label="Go to Mood" to="/ai-mood" />
      </View>
    </StyledSafeAreaView>
  );
}

