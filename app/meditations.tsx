import * as React from 'react';
import { router } from 'expo-router';
import { Alert, FlatList, Image, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useSubscription } from '@/context/subscription';

type Session = {
  id: string;
  title: string;
  intent: string;
  duration: string;
  imageUrl: string;
};

const SESSIONS: Session[] = [
  {
    id: 'sleep-10',
    title: 'Deep Sleep Reset',
    intent: 'Slow down and let go',
    duration: '10 min',
    imageUrl: 'https://picsum.photos/seed/sleep-10/200/200',
  },
  {
    id: 'focus-08',
    title: 'Clear Focus',
    intent: 'Set intentions for today',
    duration: '8 min',
    imageUrl: 'https://picsum.photos/seed/focus-08/200/200',
  },
  {
    id: 'stress-06',
    title: 'Stress Release',
    intent: 'Unclench and breathe',
    duration: '6 min',
    imageUrl: 'https://picsum.photos/seed/stress-06/200/200',
  },
  {
    id: 'gratitude-05',
    title: 'Gratitude Pause',
    intent: 'Notice what is good',
    duration: '5 min',
    imageUrl: 'https://picsum.photos/seed/gratitude-05/200/200',
  },
  {
    id: 'body-12',
    title: 'Body Scan',
    intent: 'Relax from head to toe',
    duration: '12 min',
    imageUrl: 'https://picsum.photos/seed/body-12/200/200',
  },
  {
    id: 'calm-07',
    title: 'Calm in 7',
    intent: 'Quick nervous system reset',
    duration: '7 min',
    imageUrl: 'https://picsum.photos/seed/calm-07/200/200',
  },
  {
    id: 'premium-15',
    title: 'Ocean Breath',
    intent: 'Premium session',
    duration: '15 min',
    imageUrl: 'https://picsum.photos/seed/premium-15/200/200',
  },
  {
    id: 'premium-20',
    title: 'Night Sanctuary',
    intent: 'Premium session',
    duration: '20 min',
    imageUrl: 'https://picsum.photos/seed/premium-20/200/200',
  },
  {
    id: 'premium-09',
    title: 'Anxiety Ease',
    intent: 'Premium session',
    duration: '9 min',
    imageUrl: 'https://picsum.photos/seed/premium-09/200/200',
  },
];

export default function MeditationsScreen() {
  const { isSubscribed } = useSubscription();

  const lockedStartIndex = React.useMemo(() => Math.max(SESSIONS.length - 3, 0), []);

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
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
                className="rounded-full border border-slate-600 bg-slate-900 px-4 py-2"
                onPress={() => router.push('/ai-mood' as never)}>
                <Text className="text-sm font-semibold text-slate-200">AI Mood</Text>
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
                  ? 'w-full max-w-md self-center flex-row items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/30 p-4 opacity-60'
                  : 'w-full max-w-md self-center flex-row items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-4'
              }
              onPress={() => {
                if (isLocked) {
                  router.push('/' as never);
                  return;
                }
                Alert.alert('Starting session...', item.title);
              }}>
              <View className="relative">
                <Image
                  source={{ uri: item.imageUrl }}
                  className="h-16 w-16 rounded-xl"
                  resizeMode="cover"
                />
                {isLocked ? (
                  <View className="absolute inset-0 items-center justify-center rounded-xl bg-black/50">
                    <Ionicons name="lock-closed" size={18} color="#FFFFFF" />
                  </View>
                ) : null}
              </View>

              <View className="min-w-0 flex-1">
                <Text className="text-base font-semibold text-white" numberOfLines={1}>
                  {item.title}
                </Text>
                <Text className="mt-1 text-sm text-slate-300" numberOfLines={1}>
                  {item.intent}
                </Text>
              </View>

              <View className="rounded-full bg-slate-800 px-3 py-1.5">
                <Text className="text-xs font-semibold text-slate-200">{item.duration}</Text>
              </View>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

