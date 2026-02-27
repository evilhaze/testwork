import * as React from 'react';
import { router } from 'expo-router';
import { Alert, FlatList, Image, Pressable, Text, View, type ImageSourcePropType } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useSubscription } from '@/context/subscription';

type Session = {
  id: string;
  title: string;
  intent: string;
  duration: string;
  icon?: keyof typeof Ionicons.glyphMap;
  image?: ImageSourcePropType;
};

const SESSIONS: Session[] = [
  {
    id: 'sleep-10',
    title: 'Deep Sleep Reset',
    intent: 'Slow down and let go',
    duration: '10 min',
    image: require('../assets/images/deep-sleep.png'),
  },
  {
    id: 'focus-08',
    title: 'Clear Focus',
    intent: 'Set intentions for today',
    duration: '8 min',
    image: require('../assets/images/clear-focus.png'),
  },
  {
    id: 'stress-06',
    title: 'Stress Release',
    intent: 'Unclench and breathe',
    duration: '6 min',
    image: require('../assets/images/stress-release.png'),
  },
  {
    id: 'gratitude-05',
    title: 'Gratitude Pause',
    intent: 'Notice what is good',
    duration: '5 min',
    image: require('../assets/images/gratitude-pause.png'),
  },
  {
    id: 'body-12',
    title: 'Body Scan',
    intent: 'Relax from head to toe',
    duration: '12 min',
    image: require('../assets/images/body-scan.png'),
  },
  {
    id: 'calm-07',
    title: 'Calm in 7',
    intent: 'Quick nervous system reset',
    duration: '7 min',
    image: require('../assets/images/calm-in-7.png'),
  },
  {
    id: 'premium-15',
    title: 'Ocean Breath',
    intent: 'Premium session',
    duration: '15 min',
    image: require('../assets/images/ocean-breath.png'),
  },
  {
    id: 'premium-20',
    title: 'Night Sanctuary',
    intent: 'Premium session',
    duration: '20 min',
    image: require('../assets/images/night-sanctuary.png'),
  },
  {
    id: 'premium-09',
    title: 'Anxiety Ease',
    intent: 'Premium session',
    duration: '9 min',
    image: require('../assets/images/anxiety-ease.png'),
  },
];

export default function MeditationsScreen() {
  const { isSubscribed } = useSubscription();

  const lockedStartIndex = React.useMemo(() => Math.max(SESSIONS.length - 3, 0), []);

  return (
    <View className="flex-1 bg-slate-950">
      <LinearGradient
        colors={['#020617', '#020617', '#020617']}
        className="absolute inset-0"
        pointerEvents="none"
      />

      {/* Ambient meditation glows */}
      <View pointerEvents="none" className="absolute inset-0">
        <View className="h-40 w-40 rounded-full bg-emerald-500/15 blur-3xl" style={{ top: -40, left: -40 }} />
        <View className="h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" style={{ top: 120, right: -60 }} />
        <View className="h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" style={{ bottom: -80, left: -40 }} />
      </View>

      <SafeAreaView className="flex-1">
        <FlatList
          data={SESSIONS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 28 }}
          ItemSeparatorComponent={() => <View className="h-3" />}
          ListHeaderComponent={() => (
            <View className="mb-6 w-full max-w-md self-center">
              <View className="flex-row items-start justify-between gap-3">
                <View className="flex-1">
                  <Text className="text-3xl font-extrabold tracking-tight text-white">
                    Meditations
                  </Text>
                  <Text className="mt-2 text-base leading-6 text-slate-300">
                    Pick a session. Locked sessions require Premium.
                  </Text>
                </View>

                <Pressable
                  className="rounded-full border border-slate-600 bg-slate-900/80 px-4 py-2"
                  onPress={() => router.push('/ai-mood' as never)}>
                  <Text className="text-sm font-semibold text-slate-100">AI Mood</Text>
                </Pressable>
              </View>
            </View>
          )}
          renderItem={({ item, index }) => {
            const isLocked = !isSubscribed && index >= lockedStartIndex;

            return (
              <Pressable
                className={
                  isLocked
                    ? 'w-full max-w-md self-center flex-row items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 opacity-70 shadow-lg shadow-black/40'
                    : 'w-full max-w-md self-center flex-row items-center gap-4 rounded-2xl border border-white/10 bg-slate-900/80 p-4 shadow-lg shadow-black/40'
                }
                onPress={() => {
                  if (isLocked) {
                    router.push('/' as never);
                    return;
                  }
                  Alert.alert('Starting session...', item.title);
                }}>
                {item.image ? (
                  <View className="relative h-12 w-12 overflow-hidden rounded-2xl bg-slate-900">
                    <Image source={item.image} className="h-12 w-12" resizeMode="cover" />
                    {isLocked ? (
                      <View className="absolute inset-0 items-center justify-center bg-black/40">
                        <Ionicons name="lock-closed" size={16} color="#FFFFFF" />
                      </View>
                    ) : null}
                  </View>
                ) : (
                  <View className="relative h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15">
                    {item.icon ? <Ionicons name={item.icon} size={22} color="#A5F3FC" /> : null}
                    {isLocked ? (
                      <View className="absolute -right-1 -bottom-1 h-5 w-5 items-center justify-center rounded-full bg-black/70">
                        <Ionicons name="lock-closed" size={12} color="#FFFFFF" />
                      </View>
                    ) : null}
                  </View>
                )}

                <View className="min-w-0 flex-1">
                  <Text className="text-base font-semibold text-white" numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text className="mt-1 text-sm text-slate-300" numberOfLines={1}>
                    {item.intent}
                  </Text>
                </View>

                <View className="rounded-full bg-slate-800/90 px-3 py-1.5">
                  <Text className="text-xs font-semibold text-slate-100">{item.duration}</Text>
                </View>
              </Pressable>
            );
          }}
        />
      </SafeAreaView>
    </View>
  );
}

