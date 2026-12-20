import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import * as DocumentPicker from "expo-document-picker";
import { useMemo, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { EmptyState, Eyebrow, IconButton, palette, PrimaryButton, SectionHeading, Surface, Tag } from "@/components/studymate/ui";
import { useStudyData, type ResourceKind } from "@/hooks/use-study-data";

const inputStyle = { color: palette.text, fontSize: 15, borderWidth: 1, borderColor: palette.border, borderRadius: 14, backgroundColor: palette.backgroundRaised, paddingHorizontal: 14, paddingVertical: 13 } as const;
const filters: { key: "all" | ResourceKind; label: string }[] = [{ key: "all", label: "All" }, { key: "material", label: "Materials" }, { key: "document", label: "Documents" }];

function prettySize(bytes?: number) {
  if (!bytes) return "Saved on device";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function LibraryScreen() {
  const { resources, addResource } = useStudyData();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | ResourceKind>("all");
  const [modalVisible, setModalVisible] = useState(false);
  const [kind, setKind] = useState<ResourceKind>("document");
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [type, setType] = useState("PDF");
  const [detail, setDetail] = useState("");
  const [fileUri, setFileUri] = useState<string | undefined>();
  const [fileSize, setFileSize] = useState<number | undefined>();

  const filteredResources = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const matchesKind = filter === "all" || resource.kind === filter;
      const matchesQuery = !normalized || `${resource.title} ${resource.subject} ${resource.type}`.toLowerCase().includes(normalized);
      return matchesKind && matchesQuery;
    });
  }, [filter, query, resources]);

  function openNew() {
    setKind("document");
    setTitle("");
    setSubject("");
    setType("PDF");
    setDetail("");
    setFileUri(undefined);
    setFileSize(undefined);
    setModalVisible(true);
  }

  async function pickDocument() {
    const result = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true, multiple: false, type: "*/*" });
    if (result.canceled || !result.assets?.[0]) return;
    const file = result.assets[0];
    setTitle(file.name.replace(/\.[^/.]+$/, ""));
    setType(file.name.split(".").pop()?.toUpperCase() || "FILE");
    setDetail(`${prettySize(file.size)} · Picked from device`);
    setFileUri(file.uri);
    setFileSize(file.size);
    setKind("document");
  }

  function saveResource() {
    if (!title.trim()) return;
    addResource({ title: title.trim(), subject: subject.trim() || "General", type: type.trim().toUpperCase() || "FILE", kind, detail: detail.trim() || `${kind === "document" ? prettySize(fileSize) : "Reference · Saved just now"}`, fileUri, size: fileSize });
    setModalVisible(false);
  }

  return (
    <ScreenContainer safeAreaClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 36, gap: 23 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View><Eyebrow>Study desk</Eyebrow><Text style={{ color: palette.text, fontSize: 30, fontWeight: "900", letterSpacing: -1, marginTop: 8 }}>Library</Text></View>
          <IconButton icon="add" label="Add resource" onPress={openNew} />
        </View>
        <Text style={{ color: palette.muted, fontSize: 14, lineHeight: 21 }}>Keep materials, documents, and references together—without losing the thread of your study plan.</Text>

        <View style={{ height: 50, borderRadius: 15, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface, flexDirection: "row", alignItems: "center", paddingHorizontal: 14, gap: 10 }}>
          <MaterialIcons name="search" size={20} color={palette.muted} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Search your library" placeholderTextColor={palette.dim} style={{ color: palette.text, flex: 1, fontSize: 14 }} />
        </View>

        <View style={{ flexDirection: "row", gap: 8 }}>
          {filters.map((item) => {
            const selected = filter === item.key;
            return <Pressable key={item.key} onPress={() => setFilter(item.key)} style={({ pressed }) => [{ paddingVertical: 9, paddingHorizontal: 13, borderRadius: 12, borderWidth: 1, borderColor: selected ? palette.parchment : palette.border, backgroundColor: selected ? "#302C24" : palette.surface }, pressed && { opacity: 0.7 }]}><Text style={{ color: selected ? palette.parchment : palette.muted, fontSize: 12, fontWeight: "800" }}>{item.label}</Text></Pressable>;
          })}
        </View>

        <SectionHeading eyebrow={`${filteredResources.length} saved`} title="Your resources" action="Save a file" onAction={openNew} />
        <View style={{ gap: 10 }}>
          {filteredResources.map((resource) => (
            <Surface key={resource.id} style={{ padding: 15, flexDirection: "row", alignItems: "center", gap: 13 }}>
              <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: resource.kind === "document" ? "#2A2426" : palette.surfaceSoft, alignItems: "center", justifyContent: "center" }}><MaterialIcons name={resource.kind === "document" ? "description" : "menu-book"} size={22} color={resource.kind === "document" ? palette.coral : palette.parchment} /></View>
              <View style={{ flex: 1, gap: 5 }}><Text numberOfLines={1} style={{ color: palette.text, fontSize: 14, fontWeight: "800" }}>{resource.title}</Text><Text style={{ color: palette.muted, fontSize: 12 }}>{resource.subject} · {resource.detail}</Text></View>
              <Tag tone={resource.kind === "document" ? "sage" : "default"}>{resource.type}</Tag>
            </Surface>
          ))}
          {!filteredResources.length ? <EmptyState icon="inventory-2" title="Nothing here yet" detail="Save a study guide or pick a document to build your personal library." /> : null}
        </View>

        <Surface style={{ backgroundColor: palette.backgroundRaised, borderColor: "#3C4656", flexDirection: "row", gap: 12, alignItems: "flex-start" }}>
          <MaterialIcons name="lock-outline" size={21} color={palette.sage} />
          <View style={{ flex: 1, gap: 5 }}><Text style={{ color: palette.text, fontSize: 13, fontWeight: "800" }}>Private by default</Text><Text style={{ color: palette.muted, fontSize: 12, lineHeight: 18 }}>Your local resource index stays on this device in this first release.</Text></View>
        </Surface>
      </ScrollView>

      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(3, 7, 14, 0.72)" }}>
          <View style={{ backgroundColor: palette.backgroundRaised, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, borderColor: palette.border, padding: 20, gap: 15, maxHeight: "90%" }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}><View><Eyebrow>Personal archive</Eyebrow><Text style={{ color: palette.text, fontSize: 23, fontWeight: "900", marginTop: 6 }}>Save a resource</Text></View><IconButton icon="close" label="Close resource editor" onPress={() => setModalVisible(false)} /></View>
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 12 }}>
              <View style={{ flexDirection: "row", gap: 8 }}>
                {(["document", "material"] as ResourceKind[]).map((value) => <Pressable key={value} onPress={() => setKind(value)} style={{ flex: 1, paddingVertical: 12, alignItems: "center", borderRadius: 13, borderWidth: 1, borderColor: kind === value ? palette.parchment : palette.border, backgroundColor: kind === value ? "#302C24" : palette.surface }}><Text style={{ color: kind === value ? palette.parchment : palette.muted, fontSize: 12, fontWeight: "800" }}>{value === "document" ? "Document" : "Study material"}</Text></Pressable>)}
              </View>
              {kind === "document" ? <Pressable onPress={pickDocument} style={({ pressed }) => [{ borderStyle: "dashed", borderWidth: 1, borderColor: palette.parchment, borderRadius: 15, padding: 15, flexDirection: "row", alignItems: "center", gap: 11 }, pressed && { opacity: 0.7 }]}><MaterialIcons name="upload-file" size={21} color={palette.parchment} /><View style={{ flex: 1 }}><Text style={{ color: palette.parchment, fontWeight: "800", fontSize: 13 }}>{fileUri ? "Document selected" : "Pick a document from device"}</Text><Text style={{ color: palette.muted, fontSize: 11, marginTop: 3 }}>{fileUri ? detail : "PDF, DOCX, images, and more"}</Text></View><MaterialIcons name="chevron-right" size={20} color={palette.dim} /></Pressable> : null}
              <TextInput value={title} onChangeText={setTitle} placeholder="Resource name" placeholderTextColor={palette.dim} style={inputStyle} />
              <TextInput value={subject} onChangeText={setSubject} placeholder="Subject · e.g. Biology" placeholderTextColor={palette.dim} style={inputStyle} />
              <View style={{ flexDirection: "row", gap: 10 }}><TextInput value={type} onChangeText={setType} placeholder="Type" placeholderTextColor={palette.dim} style={[inputStyle, { flex: 1 }]} /><TextInput value={detail} onChangeText={setDetail} placeholder="Short detail" placeholderTextColor={palette.dim} style={[inputStyle, { flex: 2 }]} /></View>
              <PrimaryButton label="Save to library" icon="check" onPress={saveResource} />
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ScreenContainer>
  );
}
