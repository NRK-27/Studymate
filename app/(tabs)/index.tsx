import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import { ScrollView, Text, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { Eyebrow, IconButton, palette, PrimaryButton, ProgressBar, SectionHeading, Surface, Tag } from "@/components/studymate/ui";
import { useStudyData } from "@/hooks/use-study-data";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function HomeScreen() {
  const router = useRouter();
  const { notes, resources } = useStudyData();
  const recentResources = resources.slice(0, 2);
  const recentNotes = notes.slice(0, 2);

  return (
    <ScreenContainer safeAreaClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 32, gap: 26 }}>
        <View style={{ gap: 14 }}>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
            <View>
              <Eyebrow>StudyMate · Tuesday, 20 Dec</Eyebrow>
              <Text style={{ color: palette.text, fontSize: 30, fontWeight: "900", letterSpacing: -1.1, marginTop: 8 }}>{getGreeting()}.</Text>
            </View>
            <IconButton icon="notifications-none" label="Notifications" />
          </View>
          <Text style={{ color: palette.muted, fontSize: 14, lineHeight: 21, maxWidth: 310 }}>Make the next hour count. Your desk is ready when you are.</Text>
        </View>

        <Surface style={{ padding: 20, borderColor: "#4D4638", backgroundColor: palette.backgroundRaised }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
            <View style={{ gap: 10, flex: 1, paddingRight: 12 }}>
              <Tag tone="parchment">Current focus</Tag>
              <Text style={{ color: palette.text, fontSize: 23, fontWeight: "900", letterSpacing: -0.5 }}>Biology · Cell energy</Text>
              <Text style={{ color: palette.muted, fontSize: 13, lineHeight: 19 }}>Chapter 4 · Review the pathways and make a one-page recall sheet.</Text>
            </View>
            <View style={{ width: 52, height: 52, borderRadius: 18, backgroundColor: "#302C24", alignItems: "center", justifyContent: "center" }}>
              <MaterialIcons name="auto-stories" size={26} color={palette.parchment} />
            </View>
          </View>
          <View style={{ marginTop: 22, gap: 9 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={{ color: palette.muted, fontSize: 12, fontWeight: "700" }}>Today’s study plan</Text>
              <Text style={{ color: palette.parchment, fontSize: 12, fontWeight: "800" }}>2 of 4 sessions</Text>
            </View>
            <ProgressBar progress={0.5} />
          </View>
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 20 }}>
            <View>
              <Text style={{ color: palette.text, fontSize: 18, fontWeight: "900" }}>50 min</Text>
              <Text style={{ color: palette.muted, fontSize: 11, marginTop: 3 }}>planned focus</Text>
            </View>
            <PrimaryButton label="Start focus" icon="play-arrow" onPress={() => router.push("/timer")} />
          </View>
        </Surface>

        <View style={{ gap: 12 }}>
          <SectionHeading eyebrow="Keep momentum" title="Quick actions" />
          <View style={{ flexDirection: "row", gap: 10 }}>
            <View style={{ flex: 1 }}>
              <PrimaryButton label="Write a note" icon="edit-note" onPress={() => router.push("/notes")} />
            </View>
            <View style={{ flex: 1 }}>
              <PrimaryButton label="Save a file" icon="upload-file" onPress={() => router.push("/library")} />
            </View>
          </View>
        </View>

        <View style={{ gap: 12 }}>
          <SectionHeading eyebrow="Your desk" title="Recent resources" action="See library" onAction={() => router.push("/library")} />
          <View style={{ gap: 10 }}>
            {recentResources.map((resource) => (
              <Surface key={resource.id} style={{ padding: 15, flexDirection: "row", alignItems: "center", gap: 13 }}>
                <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: resource.kind === "document" ? "#2A2426" : palette.surfaceSoft, alignItems: "center", justifyContent: "center" }}>
                  <MaterialIcons name={resource.kind === "document" ? "description" : "menu-book"} size={21} color={resource.kind === "document" ? palette.coral : palette.parchment} />
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text numberOfLines={1} style={{ color: palette.text, fontWeight: "800", fontSize: 14 }}>{resource.title}</Text>
                  <Text style={{ color: palette.muted, fontSize: 12 }}>{resource.subject} · {resource.detail}</Text>
                </View>
                <Text style={{ color: palette.dim, fontSize: 10, fontWeight: "800" }}>{resource.type}</Text>
              </Surface>
            ))}
          </View>
        </View>

        <View style={{ gap: 12 }}>
          <SectionHeading eyebrow="Captured thoughts" title="Recent notes" action="Open notes" onAction={() => router.push("/notes")} />
          <View style={{ gap: 10 }}>
            {recentNotes.map((note) => (
              <Surface key={note.id} style={{ padding: 16, gap: 9 }}>
                <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                  <Tag>{note.subject}</Tag>
                  <Text style={{ color: palette.dim, fontSize: 11 }}>{note.updatedAt}</Text>
                </View>
                <Text style={{ color: palette.text, fontSize: 15, fontWeight: "800" }}>{note.title}</Text>
                <Text numberOfLines={2} style={{ color: palette.muted, fontSize: 13, lineHeight: 19 }}>{note.body}</Text>
              </Surface>
            ))}
          </View>
        </View>

        <View style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 4 }}>
          <MaterialIcons name="offline-bolt" size={18} color={palette.sage} />
          <Text style={{ color: palette.muted, fontSize: 12, flex: 1 }}>Your notes and resource index are saved on this device and ready offline.</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
