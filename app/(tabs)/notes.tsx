import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useMemo, useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";

import { ScreenContainer } from "@/components/screen-container";
import { EmptyState, Eyebrow, IconButton, palette, PrimaryButton, SectionHeading, Tag } from "@/components/studymate/ui";
import { useStudyData, type Note } from "@/hooks/use-study-data";

const inputStyle = { color: palette.text, fontSize: 15, borderWidth: 1, borderColor: palette.border, borderRadius: 14, backgroundColor: palette.backgroundRaised, paddingHorizontal: 14, paddingVertical: 13 } as const;

export default function NotesScreen() {
  const { notes, addNote, updateNote, deleteNote } = useStudyData();
  const [query, setQuery] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [editing, setEditing] = useState<Note | null>(null);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const filteredNotes = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return notes;
    return notes.filter((note) => `${note.title} ${note.body} ${note.subject}`.toLowerCase().includes(normalized));
  }, [notes, query]);

  function openNew() {
    setEditing(null);
    setTitle("");
    setSubject("");
    setBody("");
    setModalVisible(true);
  }

  function openEdit(note: Note) {
    setEditing(note);
    setTitle(note.title);
    setSubject(note.subject);
    setBody(note.body);
    setModalVisible(true);
  }

  function saveNote() {
    if (!title.trim() || !body.trim()) return;
    const payload = { title: title.trim(), subject: subject.trim() || "General", body: body.trim() };
    if (editing) updateNote(editing.id, payload);
    else addNote(payload);
    setModalVisible(false);
  }

  return (
    <ScreenContainer safeAreaClassName="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 36, gap: 24 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
          <View>
            <Eyebrow>Personal archive</Eyebrow>
            <Text style={{ color: palette.text, fontSize: 30, fontWeight: "900", letterSpacing: -1, marginTop: 8 }}>Notes</Text>
          </View>
          <IconButton icon="add" label="Create note" onPress={openNew} />
        </View>
        <Text style={{ color: palette.muted, fontSize: 14, lineHeight: 21 }}>Keep the useful bits. Search by subject, title, or the words you want to find again.</Text>

        <View style={{ height: 50, borderRadius: 15, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface, flexDirection: "row", alignItems: "center", paddingHorizontal: 14, gap: 10 }}>
          <MaterialIcons name="search" size={20} color={palette.muted} />
          <TextInput value={query} onChangeText={setQuery} placeholder="Search your notes" placeholderTextColor={palette.dim} style={{ color: palette.text, flex: 1, fontSize: 14 }} />
          {query ? <Pressable onPress={() => setQuery("")}><MaterialIcons name="close" size={18} color={palette.muted} /></Pressable> : null}
        </View>

        <SectionHeading eyebrow={`${filteredNotes.length} entries`} title="Your notes" action="New note" onAction={openNew} />
        <View style={{ gap: 11 }}>
          {filteredNotes.map((note) => (
            <Pressable key={note.id} onPress={() => openEdit(note)} style={({ pressed }) => [{ borderRadius: 19, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.surface, padding: 17, gap: 12 }, pressed && { opacity: 0.75 }]}>
              <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <Tag>{note.subject}</Tag>
                <Text style={{ color: palette.dim, fontSize: 11 }}>{note.updatedAt}</Text>
              </View>
              <Text style={{ color: palette.text, fontSize: 16, fontWeight: "800" }}>{note.title}</Text>
              <Text numberOfLines={3} style={{ color: palette.muted, fontSize: 13, lineHeight: 20 }}>{note.body}</Text>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 5 }}><Text style={{ color: palette.parchment, fontSize: 12, fontWeight: "800" }}>Open note</Text><MaterialIcons name="arrow-forward" size={15} color={palette.parchment} /></View>
            </Pressable>
          ))}
          {!filteredNotes.length ? <EmptyState icon="search-off" title="No notes found" detail="Try another search, or capture a new idea while it is fresh." /> : null}
        </View>
      </ScrollView>

      <Modal visible={modalVisible} animationType="slide" transparent onRequestClose={() => setModalVisible(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(3, 7, 14, 0.72)" }}>
          <View style={{ backgroundColor: palette.backgroundRaised, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, borderColor: palette.border, padding: 20, gap: 15, maxHeight: "88%" }}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <View><Eyebrow>{editing ? "Refine a thought" : "New capture"}</Eyebrow><Text style={{ color: palette.text, fontSize: 23, fontWeight: "900", marginTop: 6 }}>{editing ? "Edit note" : "Write a note"}</Text></View>
              <IconButton icon="close" label="Close note editor" onPress={() => setModalVisible(false)} />
            </View>
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 12 }}>
              <TextInput value={title} onChangeText={setTitle} placeholder="Note title" placeholderTextColor={palette.dim} style={inputStyle} />
              <TextInput value={subject} onChangeText={setSubject} placeholder="Subject · e.g. Biology" placeholderTextColor={palette.dim} style={inputStyle} />
              <TextInput value={body} onChangeText={setBody} placeholder="Write the useful bits here..." placeholderTextColor={palette.dim} multiline textAlignVertical="top" style={[inputStyle, { minHeight: 150 }]} />
              <PrimaryButton label={editing ? "Save changes" : "Save note"} icon="check" onPress={saveNote} />
              {editing ? <Pressable onPress={() => { deleteNote(editing.id); setModalVisible(false); }} style={{ alignItems: "center", paddingVertical: 9 }}><Text style={{ color: palette.coral, fontWeight: "800", fontSize: 13 }}>Delete this note</Text></Pressable> : null}
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </ScreenContainer>
  );
}
