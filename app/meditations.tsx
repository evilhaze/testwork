import * as React from 'react';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'react-native-css-interop';

import { useSubscription } from '@/context/subscription';

const StyledSafeAreaView = cssInterop(SafeAreaView, { className: 'style' });

type AppRoute = '/' | '/meditations' | '/ai-mood';

function NavButton({ label, to }: { label: string; to: AppRoute }) {
  return (
    <Pressable
      className="rounded-xl bg-black px-4 py-3"
      onPress={() => {
        router.push(to as never);
      }}>
      <Text className="text-base font-semibold text-white">{label}</Text>
    </Pressable>
  );
}

export default function MeditationsScreen() {
  const { isSubscribed, setIsSubscribed } = useSubscription();

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1" contentInsetAdjustmentBehavior="automatic">
        <View className="px-6 py-8">
          <View className="gap-2">
            <Text className="text-3xl font-bold text-neutral-950">Meditations</Text>
            <Text className="text-base text-neutral-600">
              Subscription: {isSubscribed ? 'Premium active' : 'Free mode'}
            </Text>
          </View>

          <View className="mt-8 gap-3">
            <Pressable
              className="rounded-xl bg-emerald-500 px-4 py-3"
              onPress={() => setIsSubscribed(!isSubscribed)}>
              <Text className="text-base font-semibold text-white">
                Toggle subscription (demo)
              </Text>
            </Pressable>

            <NavButton label="Back to Paywall" to="/" />
            <NavButton label="Go to Mood" to="/ai-mood" />
          </View>
        </View>
      </ScrollView>
    </StyledSafeAreaView>
  );
}

