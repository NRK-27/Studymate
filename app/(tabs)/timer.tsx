import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useEffect, useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { Eyebrow, IconButton, palette, PrimaryButton, SectionHeading, Surface, Tag } from "@/components/studymate/ui";

const presets = [25, 50, 90];

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

export default function TimerScreen() {
  const [preset, setPreset] = useState(25);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionName, setSessionName] = useState("Biology · Cell energy");

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setRunning(false);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  const progress = useMemo(() => 1 - seconds / (preset * 60), [preset, seconds]);
  const completed = seconds === 0;

  function choosePreset(minutes: number) {
    setPreset(minutes);
    setSeconds(minutes * 60);
    setRunning(false);
  }

  function reset() {
    setSeconds(preset * 60);
    setRunning(false);
  }

  return (
    <ScreenContainer safeAreaClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 36, gap: 28 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View>
            <Eyebrow>Quiet mode</Eyebrow>
            <Text style={{ color: palette.text, fontSize: 30, fontWeight: "900", letterSpacing: -1, marginTop: 8 }}>Focus timer</Text>
          </View>
          <IconButton icon="more-horiz" label="Timer options" />
        </View>

        <Surface style={{ alignItems: "center", paddingVertical: 26, borderColor: running ? "#5D5748" : palette.border, backgroundColor: palette.backgroundRaised }}>
          <Tag tone={completed ? "sage" : "parchment"}>{completed ? "Session complete" : running ? "In focus" : "Ready when you are"}</Tag>
          <Text style={{ color: palette.text, fontSize: 18, fontWeight: "800", marginTop: 18 }}>{sessionName}</Text>
          <View style={{ width: 236, height: 236, borderRadius: 118, borderWidth: 8, borderColor: palette.surfaceSoft, marginVertical: 25, alignItems: "center", justifyContent: "center" }}>
            <View style={{ position: "absolute", inset: -8, borderRadius: 126, borderWidth: 8, borderColor: completed ? palette.sage : palette.parchment, borderLeftColor: progress > 0.25 ? (completed ? palette.sage : palette.parchment) : palette.surfaceSoft, transform: [{ rotate: `${-45 + progress * 360}deg` }] }} />
            <Text style={{ color: palette.parchmentSoft, fontSize: 47, fontWeight: "800", fontVariant: ["tabular-nums"], letterSpacing: -2 }}>{formatTime(seconds)}</Text>
            <Text style={{ color: palette.muted, fontSize: 12, marginTop: 7 }}>{completed ? "Take a short break" : "minutes of deep work"}</Text>
          </View>
          <View style={{ flexDirection: "row", gap: 12, width: "100%" }}>
            <View style={{ flex: 1 }}>
              <PrimaryButton label={completed ? "Start again" : running ? "Pause" : "Start focus"} icon={completed || !running ? "play-arrow" : "pause"} onPress={() => { if (completed) reset(); else setRunning((current) => !current); }} />
            </View>
            <Pressable onPress={reset} style={({ pressed }) => [{ width: 52, height: 48, borderRadius: 16, borderWidth: 1, borderColor: palette.border, alignItems: "center", justifyContent: "center" }, pressed && { opacity: 0.7 }]}>
              <MaterialIcons name="restart-alt" size={21} color={palette.muted} />
            </Pressable>
          </View>
        </Surface>

        <View style={{ gap: 13 }}>
          <SectionHeading eyebrow="Choose your rhythm" title="Session length" />
          <View style={{ flexDirection: "row", gap: 10 }}>
            {presets.map((minutes) => {
              const selected = preset === minutes;
              return (
                <Pressable key={minutes} onPress={() => choosePreset(minutes)} style={({ pressed }) => [{ flex: 1, borderRadius: 16, borderWidth: 1, borderColor: selected ? palette.parchment : palette.border, backgroundColor: selected ? "#302C24" : palette.surface, paddingVertical: 16, alignItems: "center" }, pressed && { opacity: 0.7 }]}>
                  <Text style={{ color: selected ? palette.parchment : palette.muted, fontSize: 17, fontWeight: "900" }}>{minutes}</Text>
                  <Text style={{ color: selected ? palette.parchment : palette.dim, fontSize: 10, marginTop: 3, fontWeight: "800" }}>MIN</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ gap: 12 }}>
          <SectionHeading eyebrow="A small intention" title="What are you working on?" />
          <Pressable onPress={() => setSessionName(sessionName === "Biology · Cell energy" ? "Calculus · Problem set 6" : "Biology · Cell energy")} style={{ padding: 17, borderWidth: 1, borderColor: palette.border, borderRadius: 17, backgroundColor: palette.surface, flexDirection: "row", alignItems: "center", gap: 13 }}>
            <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: palette.surfaceSoft, alignItems: "center", justifyContent: "center" }}><MaterialIcons name="edit" size={18} color={palette.parchment} /></View>
            <View style={{ flex: 1 }}>
              <Text style={{ color: palette.text, fontSize: 14, fontWeight: "800" }}>{sessionName}</Text>
              <Text style={{ color: palette.muted, fontSize: 12, marginTop: 3 }}>Tap to switch your current study intention</Text>
            </View>
            <MaterialIcons name="chevron-right" size={20} color={palette.dim} />
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
