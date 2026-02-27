import * as React from 'react';
import { router } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useSubscription } from '@/context/subscription';

type AppRoute = '/' | '/meditations' | '/ai-mood';

type Plan = 'monthly' | 'yearly';

function push(to: AppRoute) {
  // Expo Router typed-routes can lag behind file changes until regenerated.
  router.push(to as never);
}

function PrimaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      className="w-full rounded-2xl bg-emerald-500 px-5 py-4"
      onPress={onPress}
      android_ripple={{ color: 'rgba(0,0,0,0.12)' }}>
      <Text className="text-center text-base font-bold text-white">{label}</Text>
    </Pressable>
  );
}

function SecondaryButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      className="w-full rounded-2xl border border-slate-600 bg-transparent px-5 py-4"
      onPress={onPress}
      android_ripple={{ color: 'rgba(255,255,255,0.12)' }}>
      <Text className="text-center text-base font-semibold text-slate-200">{label}</Text>
    </Pressable>
  );
}

function BenefitRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  return (
    <View className="flex-row items-center gap-3">
      <View className="h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900">
        <Ionicons name={icon} size={20} color="#5EEAD4" />
      </View>
      <Text className="flex-1 text-[15px] leading-5 text-slate-300">{text}</Text>
    </View>
  );
}

export default function PaywallScreen() {
  const { setIsSubscribed } = useSubscription();
  const [selectedPlan, setSelectedPlan] = React.useState<Plan>('yearly');

  return (
    <View className="flex-1 bg-slate-950">
      <LinearGradient
        colors={['#020617', '#020617', '#020617']}
        className="absolute inset-0"
        pointerEvents="none"
      />

      {/* Ambient premium glows */}
      <View pointerEvents="none" className="absolute inset-0">
        <View className="h-40 w-40 rounded-full bg-emerald-500/20 blur-3xl" style={{ top: -40, right: -40 }} />
        <View className="h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl" style={{ top: 160, left: -60 }} />
        <View className="h-56 w-56 rounded-full bg-indigo-500/18 blur-3xl" style={{ bottom: -80, right: -40 }} />
      </View>

      <SafeAreaView className="flex-1">
        <ScrollView className="flex-1" contentInsetAdjustmentBehavior="automatic">
          <View className="px-5 py-6">
            <View className="w-full max-w-md self-center rounded-3xl border border-white/10 bg-slate-950/90 px-5 py-6 shadow-2xl shadow-black/50">
            <View className="items-center gap-3">
              <Text className="text-center text-3xl font-extrabold tracking-tight text-white">
                Unlock ZenPulse Premium
              </Text>
              <Text className="text-center text-base leading-6 text-slate-300">
                Build calm habits with guided meditations, mood insights, and a premium meditation
                experience.
              </Text>
            </View>

            <View className="mt-8 gap-4">
              <BenefitRow icon="moon" text="Deep sleep sessions and wind-down routines" />
              <BenefitRow icon="sparkles" text="AI mood reflections to spot patterns" />
              <BenefitRow icon="leaf" text="Breathwork for quick, calming resets" />
              <BenefitRow icon="lock-closed" text="Unlock all packs + future premium content" />
            </View>

            <View className="mt-10 gap-3">
              <Text className="text-base font-semibold text-white">Choose your plan</Text>

              <Pressable
                className={
                  selectedPlan === 'monthly'
                    ? 'rounded-2xl border border-emerald-400 bg-emerald-500/15 px-4 py-4'
                    : 'rounded-2xl border border-slate-700 bg-slate-900/30 px-4 py-4'
                }
                onPress={() => setSelectedPlan('monthly')}>
                <View className="flex-row items-center justify-between gap-3">
                  <View className="flex-1">
                    <Text
                      className={
                        selectedPlan === 'monthly'
                          ? 'text-base font-semibold text-white'
                          : 'text-base font-semibold text-slate-200'
                      }>
                      Monthly
                    </Text>
                    <Text
                      className={
                        selectedPlan === 'monthly'
                          ? 'mt-1 text-sm text-slate-300'
                          : 'mt-1 text-sm text-slate-400'
                      }>
                      $9.99 / month
                    </Text>
                  </View>
                  <View
                    className={
                      selectedPlan === 'monthly'
                        ? 'h-6 w-6 items-center justify-center rounded-full bg-emerald-500'
                        : 'h-6 w-6 items-center justify-center rounded-full border border-slate-600'
                    }>
                    {selectedPlan === 'monthly' ? (
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    ) : null}
                  </View>
                </View>
              </Pressable>

              <Pressable
                className={
                  selectedPlan === 'yearly'
                    ? 'rounded-2xl border border-emerald-400 bg-emerald-500/15 px-4 py-4'
                    : 'rounded-2xl border border-slate-700 bg-slate-900/30 px-4 py-4'
                }
                onPress={() => setSelectedPlan('yearly')}>
                <View className="flex-row items-center justify-between gap-3">
                  <View className="flex-1">
                    <View className="flex-row items-center gap-2">
                      <Text
                        className={
                          selectedPlan === 'yearly'
                            ? 'text-base font-semibold text-white'
                            : 'text-base font-semibold text-slate-200'
                        }>
                        Yearly
                      </Text>
                      <View className="rounded-full bg-amber-400 px-2.5 py-1">
                        <Text className="text-[11px] font-bold text-slate-950">Best value</Text>
                      </View>
                    </View>
                    <Text
                      className={
                        selectedPlan === 'yearly'
                          ? 'mt-1 text-sm text-slate-300'
                          : 'mt-1 text-sm text-slate-400'
                      }>
                      $59.99 / year
                    </Text>
                  </View>
                  <View
                    className={
                      selectedPlan === 'yearly'
                        ? 'h-6 w-6 items-center justify-center rounded-full bg-emerald-500'
                        : 'h-6 w-6 items-center justify-center rounded-full border border-slate-600'
                    }>
                    {selectedPlan === 'yearly' ? (
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    ) : null}
                  </View>
                </View>
              </Pressable>
            </View>

            <View className="mt-10 items-center gap-3">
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
              <Text className="text-center text-xs leading-4 text-slate-400">
                Cancel anytime. No commitment.
              </Text>
            </View>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

