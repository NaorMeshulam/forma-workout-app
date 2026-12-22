import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path, Circle } from "react-native-svg";
import { C } from "./src/theme";
import { ProgramsScreen, ProgressScreen, TodayScreen, WorkoutScreen } from "./src/screens";

type Tab = "today" | "workout" | "progress" | "programs";

const icons: Record<Tab, (c: string) => React.ReactNode> = {
  today: (c) => <Path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" stroke={c} strokeWidth={2} fill="none" strokeLinejoin="round" />,
  workout: (c) => <Path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12" stroke={c} strokeWidth={2.2} fill="none" strokeLinecap="round" />,
  progress: (c) => <Path d="M4 19V11M10 19V5M16 19v-6M22 19H2" stroke={c} strokeWidth={2.2} fill="none" strokeLinecap="round" />,
  programs: (c) => (
    <>
      <Circle cx={12} cy={12} r={9} stroke={c} strokeWidth={2} fill="none" />
      <Path d="M12 7v5l3 2" stroke={c} strokeWidth={2} fill="none" strokeLinecap="round" />
    </>
  ),
};

const labels: Record<Tab, string> = { today: "Today", workout: "Workout", progress: "Progress", programs: "Programs" };

export default function App() {
  const [tab, setTab] = useState<Tab>("today");
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
        <StatusBar style="light" />
        <View style={{ flex: 1 }}>
          {tab === "today" && <TodayScreen onStart={() => setTab("workout")} />}
          {tab === "workout" && <WorkoutScreen />}
          {tab === "progress" && <ProgressScreen />}
          {tab === "programs" && <ProgramsScreen />}
        </View>
        <View
          style={{
            position: "absolute",
            left: 16,
            right: 16,
            bottom: 20,
            flexDirection: "row",
            backgroundColor: "#1d2125",
            borderRadius: 28,
            padding: 8,
            borderWidth: 1,
            borderColor: C.line,
          }}
        >
          {(Object.keys(labels) as Tab[]).map((t) => {
            const active = tab === t;
            return (
              <Pressable key={t} onPress={() => setTab(t)} style={{ flex: 1, alignItems: "center", paddingVertical: 8, borderRadius: 20, backgroundColor: active ? C.lime : "transparent" }}>
                <Svg width={22} height={22} viewBox="0 0 24 24">{icons[t](active ? "#111" : C.sub)}</Svg>
                <Text style={{ fontSize: 11, marginTop: 3, fontWeight: "700", color: active ? "#111" : C.sub }}>{labels[t]}</Text>
              </Pressable>
            );
          })}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
