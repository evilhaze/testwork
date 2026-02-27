import * as React from 'react';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'react-native-css-interop';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { useSubscription } from '@/context/subscription';

const StyledSafeAreaView = cssInterop(SafeAreaView, { className: 'style' });
const StyledLinearGradient = cssInterop(LinearGradient, { className: 'style' });

type AppRoute = '/' | '/meditations' | '/ai-mood';

type Plan = 'monthly' | 'yearly';

function push(to: AppRoute) {
  // Expo Router typed-routes can lag behind file changes until regenerated.
  router.push(to as never);
}

function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      className="rounded-2xl bg-emerald-400 px-5 py-4"
      onPress={onPress}
      android_ripple={{ color: 'rgba(0,0,0,0.12)' }}>
      <Text className="text-center text-base font-bold text-neutral-950">{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      className="rounded-2xl border border-white/15 bg-white/5 px-5 py-4"
      onPress={onPress}
      android_ripple={{ color: 'rgba(255,255,255,0.12)' }}>
      <Text className="text-center text-base font-semibold text-white">{label}</Text>
    </Pressable>
  );
}

function BenefitRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View className="flex-row items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
      <View className="h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15">
        <Ionicons name={icon} size={20} color="#34D399" />
      </View>
      <Text className="flex-1 text-[15px] leading-5 text-white/90">{text}</Text>
    </View>
  );
}

function PlanCard({
  title,
  price,
  badge,
  selected,
  onPress,
}: {
  title: string;
  price: string;
  badge?: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={[
        'rounded-2xl border px-4 py-4',
        selected ? 'border-emerald-300/40 bg-emerald-400/15' : 'border-white/12 bg-transparent',
      ].join(' ')}>
      <View className="flex-row items-start justify-between gap-3">
        <View className="flex-1">
          <Text className="text-base font-semibold text-white">{title}</Text>
          <Text className="mt-1 text-sm text-white/70">{price}</Text>
        </View>

        <View className="items-end gap-2">
          {badge ? (
            <View className="rounded-full bg-emerald-400 px-3 py-1">
              <Text className="text-xs font-bold text-neutral-950">{badge}</Text>
            </View>
          ) : null}
          <View
            className={[
              'h-6 w-6 items-center justify-center rounded-full border',
              selected ? 'border-emerald-300 bg-emerald-400' : 'border-white/25 bg-transparent',
            ].join(' ')}>
            {selected ? <Ionicons name="checkmark" size={16} color="#0A0A0A" /> : null}
          </View>
        </View>
      </View>
    </Pressable>
  );
}

export default function PaywallScreen() {
  const { setIsSubscribed } = useSubscription();
  const [selectedPlan, setSelectedPlan] = React.useState<Plan>('yearly');

  return (
    <View className="flex-1 bg-[#070B14]">
      <StyledLinearGradient
        className="absolute inset-0"
        colors={['#070B14', '#0E1A2B', '#08101E', '#070B14']}
        locations={[0, 0.35, 0.7, 1]}
      />
      <View className="absolute inset-0 bg-black/25" />

      <StyledSafeAreaView className="flex-1">
        <ScrollView className="flex-1" contentInsetAdjustmentBehavior="automatic">
          <View className="px-6 py-8">
            <View className="gap-3">
              <Text className="text-4xl font-extrabold tracking-tight text-white">
                Unlock ZenPulse Premium
              </Text>
              <Text className="text-base leading-6 text-white/75">
                Build calm habits with guided meditations, mood insights, and a distraction-free
                experience.
              </Text>
            </View>

            <View className="mt-8 gap-3">
              <BenefitRow icon="moon" text="Deep sleep meditations & wind-down routines" />
              <BenefitRow icon="sparkles" text="AI mood reflections to spot patterns" />
              <BenefitRow icon="leaf" text="Breathwork sessions for quick resets" />
              <BenefitRow icon="lock-closed" text="Unlock all packs + future premium content" />
            </View>

            <View className="mt-10 gap-3">
              <Text className="text-lg font-semibold text-white">Choose your plan</Text>

              <PlanCard
                title="Monthly"
                price="$9.99 / month"
                selected={selectedPlan === 'monthly'}
                onPress={() => setSelectedPlan('monthly')}
              />
              <PlanCard
                title="Yearly"
                price="$59.99 / year"
                badge="Best value"
                selected={selectedPlan === 'yearly'}
                onPress={() => setSelectedPlan('yearly')}
              />
            </View>

            <View className="mt-10 gap-3">
              <PrimaryButton
                label="Try Free"
                onPress={() => {
                  setIsSubscribed(true);
                  push('/meditations');
                }}
              />
              <SecondaryButton
                label="Maybe Later"
                onPress={() => {
                  setIsSubscribed(false);
                  push('/meditations');
                }}
              />
              <Text className="mt-2 text-center text-xs leading-4 text-white/50">
                Selected plan: {selectedPlan === 'yearly' ? 'Yearly' : 'Monthly'}
              </Text>
            </View>
          </View>
        </ScrollView>
      </StyledSafeAreaView>
    </View>
  );
}

