import { Text, View, Pressable, type ViewStyle, type TextStyle } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { C } from "./theme";

export function T({ s, style, children }: { s?: "h1" | "h2" | "h3" | "body" | "sub" | "small"; style?: TextStyle; children: React.ReactNode }) {
  const map: Record<string, TextStyle> = {
    h1: { fontSize: 30, fontWeight: "800", letterSpacing: -0.6 },
    h2: { fontSize: 22, fontWeight: "700", letterSpacing: -0.3 },
    h3: { fontSize: 17, fontWeight: "700" },
    body: { fontSize: 15 },
    sub: { fontSize: 14, color: C.sub },
    small: { fontSize: 12, color: C.sub },
  };
  return <Text style={[{ color: C.text }, map[s ?? "body"], style]}>{children}</Text>;
}

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[{ backgroundColor: C.card, borderRadius: 22, padding: 18 }, style]}>{children}</View>;
}

export function Ring({ size, stroke, progress, color, children }: { size: number; stroke: number; progress: number; color: string; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={{ position: "absolute", transform: [{ rotate: "-90deg" }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={C.card2} strokeWidth={stroke} fill="none" />
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${circ}`} strokeDashoffset={circ * (1 - Math.min(progress, 1))} />
      </Svg>
      {children}
    </View>
  );
}

export function Button({ label, onPress, tone = "lime", style }: { label: string; onPress?: () => void; tone?: "lime" | "dark"; style?: ViewStyle }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        { backgroundColor: tone === "lime" ? C.lime : C.card2, borderRadius: 999, paddingVertical: 15, alignItems: "center", transform: [{ scale: pressed ? 0.97 : 1 }] },
        style,
      ]}
    >
      <Text style={{ color: tone === "lime" ? "#111" : C.text, fontWeight: "800", fontSize: 16 }}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, active, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ backgroundColor: active ? C.text : C.card, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 }}>
      <Text style={{ color: active ? "#111" : C.sub, fontWeight: "600", fontSize: 13 }}>{label}</Text>
    </Pressable>
  );
}
