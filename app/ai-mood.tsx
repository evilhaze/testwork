import * as React from 'react';
import { router } from 'expo-router';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

type MoodKey = 'calm' | 'anxious' | 'sleepy';

type MoodConfig = {
  key: MoodKey;
  label: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const MOODS: MoodConfig[] = [
  {
    key: 'calm',
    label: 'Calm',
    description: 'Balanced, but want gentle focus.',
    icon: 'leaf',
  },
  {
    key: 'anxious',
    label: 'Anxious',
    description: 'Mind racing, feeling tense.',
    icon: 'pulse',
  },
  {
    key: 'sleepy',
    label: 'Sleepy',
    description: 'Heavy eyes, ready to rest.',
    icon: 'moon',
  },
];

// Example LLM prompt that would be sent:
// "Generate a short calming meditation affirmation for a user feeling <mood>. Keep it under 25 words."

export default function MoodScreen() {
  const [selectedMood, setSelectedMood] = React.useState<MoodKey | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [affirmation, setAffirmation] = React.useState<string | null>(null);

  const handleSelectMood = (mood: MoodKey) => {
    if (isLoading) return;
    setSelectedMood(mood);
    setIsLoading(true);
    setAffirmation(null);

    setTimeout(() => {
      let text: string;
      switch (mood) {
        case 'calm':
          text = 'Each breath softens your body and clears your mind.';
          break;
        case 'anxious':
          text = 'You are safe in this moment; your breath gently anchors you.';
          break;
        case 'sleepy':
          text = 'It is okay to let go; your body knows how to drift into rest.';
          break;
        default:
          text = 'You are exactly where you need to be right now.';
      }
      setAffirmation(text);
      setIsLoading(false);
    }, 600);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-950">
      <View className="flex-1 px-5 py-6">
        <View className="flex-row items-center justify-between">
          <View className="gap-2">
            <Text className="text-3xl font-extrabold tracking-tight text-white">
              AI Mood Setup
            </Text>
            <Text className="text-sm text-slate-300">
              Choose how you feel to get a tailored affirmation.
            </Text>
          </View>

          <Pressable
            className="rounded-full border border-slate-600 bg-slate-900/80 px-4 py-2"
            onPress={() => router.push('/meditations' as never)}>
            <Text className="text-sm font-semibold text-slate-100">Back</Text>
          </Pressable>
        </View>

        <View className="mt-8 gap-3">
          {MOODS.map((mood) => {
            const isActive = selectedMood === mood.key;
            return (
              <Pressable
                key={mood.key}
                className={
                  isActive
                    ? 'flex-row items-center gap-3 rounded-2xl border border-emerald-400 bg-emerald-500/15 px-4 py-4'
                    : 'flex-row items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/60 px-4 py-4'
                }
                onPress={() => handleSelectMood(mood.key)}>
                <View className="h-12 w-12 items-center justify-center rounded-2xl bg-slate-900">
                  <Ionicons
                    name={mood.icon}
                    size={24}
                    color={isActive ? '#6EE7B7' : '#E5E7EB'}
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-white">{mood.label}</Text>
                  <Text className="mt-1 text-sm text-slate-300" numberOfLines={1}>
                    {mood.description}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View className="mt-8 flex-1">
          <View className="min-h-[120px] rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
            {isLoading ? (
              <View className="h-full items-center justify-center gap-3">
                <ActivityIndicator size="small" color="#6EE7B7" />
                <Text className="text-sm text-slate-300">
                  Breathing with you while we tune your affirmation...
                </Text>
              </View>
            ) : affirmation && selectedMood ? (
              <View className="gap-2">
                <Text className="text-xs font-semibold uppercase tracking-wide text-emerald-400">
                  Your affirmation
                </Text>
                <Text className="text-base leading-6 text-slate-100">{affirmation}</Text>
              </View>
            ) : (
              <View className="gap-2">
                <Text className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Waiting for a mood
                </Text>
                <Text className="text-sm text-slate-300">
                  Pick how you are feeling to receive a short, calming affirmation.
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

