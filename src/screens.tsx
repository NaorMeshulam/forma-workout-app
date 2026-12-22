import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, ScrollView, View } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import { C, HISTORY, PRS, WEEK, WORKOUT, type Exercise } from "./theme";
import { Button, Card, Chip, Ring, T } from "./ui";

const pad = { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 120 };

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(v, { toValue: 1, duration: 450, delay, useNativeDriver: true }).start();
  }, [v, delay]);
  return <Animated.View style={{ opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] }}>{children}</Animated.View>;
}

/* ---------------- Today ---------------- */

export function TodayScreen({ onStart }: { onStart: () => void }) {
  const stats = [
    { label: "Move", value: "540", unit: "kcal", p: 0.72, color: C.coral },
    { label: "Train", value: "34", unit: "min", p: 0.57, color: C.lime },
    { label: "Steps", value: "8.2k", unit: "", p: 0.82, color: C.sky },
  ];
  return (
    <ScrollView contentContainerStyle={pad} showsVerticalScrollIndicator={false}>
      <FadeIn>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View>
            <T s="sub">Tuesday, 22 December</T>
            <T s="h1" style={{ marginTop: 4 }}>Morning, Alex</T>
          </View>
          <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: C.lime, alignItems: "center", justifyContent: "center" }}>
            <T s="h3" style={{ color: "#111" }}>A</T>
          </View>
        </View>
      </FadeIn>

      <FadeIn delay={80}>
        <Card style={{ marginTop: 22, flexDirection: "row", alignItems: "center", gap: 18 }}>
          <Ring size={124} stroke={12} progress={0.72} color={C.coral}>
            <Ring size={94} stroke={12} progress={0.57} color={C.lime}>
              <Ring size={64} stroke={12} progress={0.82} color={C.sky} />
            </Ring>
          </Ring>
          <View style={{ flex: 1, gap: 12 }}>
            {stats.map((s) => (
              <View key={s.label}>
                <T s="small">{s.label}</T>
                <T s="h3" style={{ color: s.color }}>
                  {s.value} <T s="small">{s.unit}</T>
                </T>
              </View>
            ))}
          </View>
        </Card>
      </FadeIn>

      <FadeIn delay={160}>
        <View style={{ marginTop: 18, borderRadius: 26, backgroundColor: C.lime, padding: 22, overflow: "hidden" }}>
          <Svg width={220} height={160} style={{ position: "absolute", right: -40, top: -20, opacity: 0.25 }} viewBox="0 0 100 80">
            <Path d="M10 70 L35 20 L50 45 L62 30 L90 70 Z" fill="#111" />
          </Svg>
          <T s="small" style={{ color: "#3b4a00", fontWeight: "700" }}>TODAY'S PLAN · WEEK 6</T>
          <T s="h2" style={{ color: "#111", marginTop: 8 }}>{WORKOUT.title}</T>
          <T s="sub" style={{ color: "#3b4a00", marginTop: 4 }}>
            {WORKOUT.exercises.length} exercises · {WORKOUT.minutes} min · Intermediate
          </T>
          <Pressable onPress={onStart} style={{ marginTop: 18, backgroundColor: "#111", borderRadius: 999, paddingVertical: 14, alignItems: "center" }}>
            <T s="h3">Start workout</T>
          </Pressable>
        </View>
      </FadeIn>

      <FadeIn delay={240}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 26, marginBottom: 12 }}>
          <T s="h3">Recent activity</T>
          <T s="sub">See all</T>
        </View>
        <View style={{ gap: 10 }}>
          {HISTORY.slice(0, 3).map((h) => (
            <Card key={h.title} style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 14 }}>
              <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: C.card2, alignItems: "center", justifyContent: "center" }}>
                <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: h.color }} />
              </View>
              <View style={{ flex: 1 }}>
                <T s="h3" style={{ fontSize: 15 }}>{h.title}</T>
                <T s="small">{h.date} · {h.mins} min</T>
              </View>
              <T style={{ fontWeight: "700" }}>{h.volume}</T>
            </Card>
          ))}
        </View>
      </FadeIn>
    </ScrollView>
  );
}

/* ---------------- Workout ---------------- */

export function WorkoutScreen() {
  const [ex, setEx] = useState<Exercise[]>(WORKOUT.exercises);
  const [rest, setRest] = useState(0);
  useEffect(() => {
    if (rest <= 0) return;
    const t = setTimeout(() => setRest((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [rest]);

  const total = ex.reduce((a, e) => a + e.sets.length, 0);
  const done = ex.reduce((a, e) => a + e.sets.filter((s) => s.done).length, 0);

  function toggle(ei: number, si: number) {
    setEx((prev) =>
      prev.map((e, i) => (i !== ei ? e : { ...e, sets: e.sets.map((s, j) => (j !== si ? s : { ...s, done: !s.done })) }))
    );
    if (!ex[ei].sets[si].done) setRest(90);
  }

  return (
    <ScrollView contentContainerStyle={pad} showsVerticalScrollIndicator={false}>
      <T s="sub">In progress · 18:42</T>
      <T s="h1" style={{ marginTop: 4 }}>{WORKOUT.title}</T>
      <View style={{ marginTop: 16, height: 8, backgroundColor: C.card2, borderRadius: 4 }}>
        <View style={{ width: `${(done / total) * 100}%`, height: 8, backgroundColor: C.lime, borderRadius: 4 }} />
      </View>
      <T s="small" style={{ marginTop: 8 }}>{done} of {total} sets done</T>

      {rest > 0 && (
        <Card style={{ marginTop: 16, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: C.card2 }}>
          <View>
            <T s="small">Rest timer</T>
            <T s="h2" style={{ color: C.lime }}>
              {Math.floor(rest / 60)}:{String(rest % 60).padStart(2, "0")}
            </T>
          </View>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Chip label="+15s" onPress={() => setRest((r) => r + 15)} />
            <Chip label="Skip" active onPress={() => setRest(0)} />
          </View>
        </Card>
      )}

      <View style={{ gap: 14, marginTop: 18 }}>
        {ex.map((e, ei) => (
          <Card key={e.id}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <View>
                <T s="h3">{e.name}</T>
                <T s="small">{e.muscle}</T>
              </View>
              <T s="small">{e.sets.filter((s) => s.done).length}/{e.sets.length}</T>
            </View>
            <View style={{ flexDirection: "row", marginTop: 14, paddingBottom: 6 }}>
              {["Set", "kg", "Reps", ""].map((h, i) => (
                <T key={i} s="small" style={{ flex: i === 3 ? 0.7 : 1 }}>{h}</T>
              ))}
            </View>
            {e.sets.map((s, si) => (
              <View key={si} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 7, backgroundColor: s.done ? "rgba(212,255,58,0.08)" : "transparent", borderRadius: 10 }}>
                <T style={{ flex: 1, fontWeight: "700" }}>{si + 1}</T>
                <T style={{ flex: 1 }}>{s.kg ? s.kg : "BW"}</T>
                <T style={{ flex: 1 }}>{s.reps}</T>
                <Pressable onPress={() => toggle(ei, si)} style={{ flex: 0.7, alignItems: "flex-end" }}>
                  <View style={{ width: 30, height: 30, borderRadius: 9, backgroundColor: s.done ? C.lime : C.card2, alignItems: "center", justifyContent: "center" }}>
                    {s.done && (
                      <Svg width={16} height={16} viewBox="0 0 24 24">
                        <Path d="M5 12.5l4.5 4.5L19 7.5" stroke="#111" strokeWidth={3} fill="none" strokeLinecap="round" />
                      </Svg>
                    )}
                  </View>
                </Pressable>
              </View>
            ))}
          </Card>
        ))}
      </View>
      <Button label="Finish workout" style={{ marginTop: 20 }} />
    </ScrollView>
  );
}

/* ---------------- Progress ---------------- */

export function ProgressScreen() {
  const [range, setRange] = useState("Week");
  const max = Math.max(...WEEK.map((w) => w.mins));
  const W = 320;
  const H = 150;
  const bw = 28;
  const gap = (W - bw * WEEK.length) / (WEEK.length - 1);
  const totalMin = WEEK.reduce((a, w) => a + w.mins, 0);
  return (
    <ScrollView contentContainerStyle={pad} showsVerticalScrollIndicator={false}>
      <T s="h1">Progress</T>
      <View style={{ flexDirection: "row", gap: 8, marginTop: 14 }}>
        {["Week", "Month", "Year"].map((r) => (
          <Chip key={r} label={r} active={range === r} onPress={() => setRange(r)} />
        ))}
      </View>

      <Card style={{ marginTop: 18 }}>
        <T s="small">Training time</T>
        <View style={{ flexDirection: "row", alignItems: "baseline", gap: 8, marginTop: 4 }}>
          <T s="h1">{Math.floor(totalMin / 60)}h {totalMin % 60}m</T>
          <T style={{ color: C.lime, fontWeight: "700" }}>+18% vs last week</T>
        </View>
        <Svg width="100%" height={H + 24} viewBox={`0 0 ${W} ${H + 24}`} style={{ marginTop: 14 }}>
          {WEEK.map((w, i) => {
            const h = w.mins ? (w.mins / max) * H : 6;
            const x = i * (bw + gap);
            return <Rect key={i} x={x} y={H - h} width={bw} height={h} rx={9} fill={w.mins === max ? C.lime : w.mins ? "#4a5560" : C.card2} />;
          })}
        </Svg>
        <View style={{ flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 8, marginTop: -14 }}>
          {WEEK.map((w, i) => (
            <T key={i} s="small">{w.d}</T>
          ))}
        </View>
      </Card>

      <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
        <Card style={{ flex: 1 }}>
          <T s="small">Workouts</T>
          <T s="h2" style={{ marginTop: 4 }}>5</T>
          <T s="small" style={{ color: C.lime }}>Goal 4 ✓</T>
        </Card>
        <Card style={{ flex: 1 }}>
          <T s="small">Streak</T>
          <T s="h2" style={{ marginTop: 4, color: C.coral }}>12 days</T>
          <T s="small">Best 21</T>
        </Card>
      </View>

      <T s="h3" style={{ marginTop: 24, marginBottom: 12 }}>Personal records</T>
      <View style={{ gap: 10 }}>
        {PRS.map((p) => (
          <Card key={p.name} style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 16 }}>
            <T s="h3" style={{ fontSize: 15 }}>{p.name}</T>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <T style={{ fontWeight: "800", fontSize: 17 }}>{p.kg} kg</T>
              <View style={{ backgroundColor: "rgba(212,255,58,0.14)", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 }}>
                <T s="small" style={{ color: C.lime, fontWeight: "700" }}>{p.delta}</T>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
}

/* ---------------- Programs ---------------- */

export function ProgramsScreen() {
  const [cat, setCat] = useState("All");
  const programs = [
    { name: "Strength foundations", weeks: 8, level: "Beginner", color: C.lime, cat: "Strength" },
    { name: "Run your first 10K", weeks: 10, level: "All levels", color: C.sky, cat: "Cardio" },
    { name: "Hypertrophy split", weeks: 12, level: "Advanced", color: C.coral, cat: "Strength" },
    { name: "Mobility reset", weeks: 4, level: "All levels", color: "#c9a7ff", cat: "Mobility" },
  ].filter((p) => cat === "All" || p.cat === cat);
  return (
    <ScrollView contentContainerStyle={pad} showsVerticalScrollIndicator={false}>
      <T s="h1">Programs</T>
      <T s="sub" style={{ marginTop: 4 }}>Structured plans that adapt to your progress.</T>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }} contentContainerStyle={{ gap: 8 }}>
        {["All", "Strength", "Cardio", "Mobility"].map((c) => (
          <Chip key={c} label={c} active={cat === c} onPress={() => setCat(c)} />
        ))}
      </ScrollView>
      <View style={{ gap: 14, marginTop: 18 }}>
        {programs.map((p, i) => (
          <FadeIn key={p.name} delay={i * 70}>
            <View style={{ backgroundColor: C.card, borderRadius: 24, overflow: "hidden" }}>
              <View style={{ height: 96, backgroundColor: p.color, justifyContent: "flex-end", padding: 16 }}>
                <Svg width={140} height={96} style={{ position: "absolute", right: 0, top: 0, opacity: 0.25 }} viewBox="0 0 140 96">
                  <Path d="M0 96 C40 30 80 80 140 10 L140 96 Z" fill="#111" />
                </Svg>
                <T s="small" style={{ color: "#111", fontWeight: "800" }}>{p.weeks} WEEKS</T>
              </View>
              <View style={{ padding: 16, flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <View>
                  <T s="h3">{p.name}</T>
                  <T s="small">{p.level} · {p.cat}</T>
                </View>
                <View style={{ backgroundColor: C.card2, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8 }}>
                  <T style={{ fontWeight: "700", fontSize: 13 }}>Join</T>
                </View>
              </View>
            </View>
          </FadeIn>
        ))}
      </View>
    </ScrollView>
  );
}
