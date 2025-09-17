import { Stack, useRouter } from "expo-router";
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';


export default function Dashboard( ) {
  const router = useRouter();
  return (
    <>
      <Stack.Screen
        options={{
          headerTransparent: false,
          headerShadowVisible: true,
          headerStyle: { backgroundColor: '#ffffff' },
          headerTitleAlign: 'left',
          headerTitle: () => (
            <View className="flex-row items-center gap-2">
              <View className="w-7 h-7 rounded-lg bg-sky-500" />
              <Text className="text-lg font-extrabold text-gray-900">Temvelo</Text>
            </View>          ),
          headerRight: () => (
            <View className="flex-row items-center gap-3 pr-2">
              <TouchableOpacity className="p-1.5 rounded-full bg-gray-900/5">
                <Text className="text-base">🔔</Text>
              </TouchableOpacity>
              <View className="w-7 h-7 rounded-full bg-emerald-500" />
            </View>
          ),
        }}
      />
      <ScrollView className="flex-1 bg-green-50" contentContainerStyle={{ padding: 16, paddingBottom: 40, gap: 16 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between py-2 bg-white/60">
          <View>
            <Text className="text-2xl font-bold text-gray-900">Welcome back, Citizen!</Text>
            <Text className="mt-1 text-gray-500">
              Together, we&#39;re protecting Eswatini&#39;s environment for future generations.
            </Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="flex-row flex-wrap gap-3">
          <QuickActionCard title="Report Issue" subtitle="Report environmental concerns" colorFrom="#ff6a3d" colorTo="#ff9248" />
          <QuickActionCard title="Vote & Decide" subtitle="Participate in polls" colorFrom="#6f6bff" colorTo="#b06cff" />
          <QuickActionCard title="Applications" subtitle="Assessments & funding" colorFrom="#16a34a" colorTo="#22c55e" />
          <QuickActionCard title="Resources" subtitle="Events & updates" colorFrom="#7c3aed" colorTo="#e879f9" />
        </View>

        {/* Recent Reports */}
        <CardSection title="Recent Environmental Reports" subtitle="Latest issues reported by the community">
          <ReportItem id="1" onPress={(id) => router.push(`/report/${id}` as any)} title="Water pollution in Manzini River" date="2024-01-15" priority="High" status="Under Review" />
          <ReportItem id="2" onPress={(id) => router.push(`/report/${id}` as any)} title="Illegal dumping near Mbabane" date="2024-01-14" priority="Medium" status="Resolved" />
          <ReportItem id="3" onPress={(id) => router.push(`/report/${id}` as any)} title="Air quality concerns in industrial area" date="2024-01-13" priority="High" status="In Progress" />
        </CardSection>

        {/* Active Polls */}
        <CardSection title="Active Polls">
          <PollBar title="Should we ban single-use plastics?" progress={0.78} votesLabel="1247 votes" ends="Ends 2024-01-20" />
          <PollBar title="Priority areas for reforestation" progress={0.74} votesLabel="892 votes" ends="Ends 2024-01-25" />
        </CardSection>

        {/* Upcoming Events */}
        <CardSection title="Upcoming Events">
          <EventItem title="Community Clean-up Day" date="2024-01-22" location="Ezulwini Valley" />
          <EventItem title="Environmental Workshop" date="2024-01-28" location="Mbabane Community Center" light />
        </CardSection>

        {/* Stats Banner */}
        <View className="mt-1 bg-emerald-500 rounded-2xl items-center py-6">
          <Text className="text-emerald-100 text-lg mb-1">↗</Text>
          <Text className="text-white text-2xl font-extrabold">2,847</Text>
          <Text className="text-emerald-100 mt-1">Issues Resolved This Year</Text>
        </View>
      </ScrollView>
    </>
  );
}

function QuickActionCard({
  title,
  subtitle,
  colorFrom,
  colorTo,
}: {
  title: string;
  subtitle: string;
  colorFrom: string;
  colorTo: string;
}) {
  return (
    <TouchableOpacity activeOpacity={0.85} className="relative w-[48%] rounded-xl p-4 overflow-hidden" style={{ backgroundColor: colorFrom }}>
      <View className="absolute right-[-30px] top-[-30px] w-[140px] h-[140px] rounded-full opacity-35" style={{ backgroundColor: colorTo }} />
      <Text className="text-white font-bold text-base mb-1.5">{title}</Text>
      <Text className="text-white opacity-90">{subtitle}</Text>
    </TouchableOpacity>
  );
}

function CardSection({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <View className="bg-white rounded-xl p-3.5 shadow-sm">
      <Text className="text-base font-bold text-gray-900">{title}</Text>
      {subtitle ? <Text className="mt-0.5 text-gray-500">{subtitle}</Text> : null}
      <View className="mt-2.5 gap-2.5">{children}</View>
    </View>
  );
}

function ReportItem({
  id,
  onPress,
  title,
  date,
  priority,
  status,
}: {
  id: string;
  onPress?: (id: string) => void;
  title: string;
  date: string;
  priority: 'High' | 'Medium' | 'Low' | string;
  status: 'Under Review' | 'Resolved' | 'In Progress' | string;
}) {
  const priorityColor = priority === 'High' ? '#ef4444' : priority === 'Medium' ? '#f59e0b' : '#10b981';
  const statusColor = status === 'Resolved' ? '#111827' : status === 'Under Review' ? '#6b7280' : '#374151';
  return (
    <TouchableOpacity activeOpacity={0.8} onPress={() => onPress?.(id)} className="flex-row items-center bg-gray-50 rounded-xl py-2.5 px-3">
      <View className="flex-1">
        <Text className="font-semibold text-gray-900">{title}</Text>
        <Text className="mt-0.5 text-gray-500 text-xs">{date}</Text>
      </View>
      <View className="flex-row gap-2">
        <View className="border px-2 py-1 rounded-full" style={{ backgroundColor: priorityColor + '22', borderColor: priorityColor }}>
          <Text className="text-xs font-semibold" style={{ color: priorityColor }}>{priority}</Text>
        </View>
        <View className="border px-2 py-1 rounded-full bg-gray-100 border-gray-200">
          <Text className="text-xs font-semibold" style={{ color: statusColor }}>{status}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function PollBar({
  title,
  progress,
  votesLabel,
  ends,
}: {
  title: string;
  progress: number; // 0..1
  votesLabel: string;
  ends: string;
}) {
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <View className="bg-violet-50 rounded-xl p-3">
      <Text className="font-semibold text-gray-900">{title}</Text>
      <View className="mt-1.5 flex-row justify-between">
        <Text className="text-gray-500 text-xs">{votesLabel}</Text>
        <Text className="text-gray-500 text-xs">{ends}</Text>
      </View>
      <View className="mt-2 h-2 bg-gray-200 rounded-lg overflow-hidden">
        <View className="h-full bg-indigo-500" style={{ width: `${clamped * 100}%` }} />
      </View>
    </View>
  );
}

function EventItem({
  title,
  date,
  location,
  light,
}: {
  title: string;
  date: string;
  location: string;
  light?: boolean;
}) {
  return (
    <View className={`rounded-xl p-3 ${light ? 'bg-emerald-50' : 'bg-emerald-100'}`}>
      <Text className="font-semibold text-gray-900">{title}</Text>
      <Text className="text-gray-500 text-xs mt-0.5">{date}</Text>
      <Text className="text-gray-500 text-xs mt-0.5">{location}</Text>
    </View>
  );
}
