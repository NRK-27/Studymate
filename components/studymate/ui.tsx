import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Pressable, StyleSheet, Text, View, type PressableProps, type ViewProps } from "react-native";

export const palette = {
  background: "#0B1220",
  backgroundRaised: "#101A2B",
  surface: "#151F30",
  surfaceSoft: "#1B273A",
  parchment: "#E8D7B5",
  parchmentSoft: "#F3E9D3",
  text: "#F7F1E5",
  muted: "#9AA6B8",
  dim: "#718096",
  border: "#26354A",
  sage: "#8FB7A5",
  sageSoft: "#20382F",
  coral: "#D98D78",
};

export function Surface({ children, style, ...props }: ViewProps) {
  return (
    <View style={[styles.surface, style]} {...props}>
      {children}
    </View>
  );
}

export function Eyebrow({ children }: { children: string }) {
  return <Text style={styles.eyebrow}>{children.toUpperCase()}</Text>;
}

export function PrimaryButton({ label, icon, ...props }: PressableProps & { label: string; icon?: keyof typeof MaterialIcons.glyphMap }) {
  return (
    <Pressable {...props} style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
      {icon ? <MaterialIcons name={icon} size={18} color={palette.background} /> : null}
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

export function IconButton({ icon, label, onPress }: { icon: keyof typeof MaterialIcons.glyphMap; label: string; onPress?: () => void }) {
  return (
    <Pressable accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}>
      <MaterialIcons name={icon} size={22} color={palette.parchment} />
    </Pressable>
  );
}

export function Tag({ children, tone = "default" }: { children: string; tone?: "default" | "sage" | "parchment" }) {
  const style = tone === "sage" ? styles.tagSage : tone === "parchment" ? styles.tagParchment : styles.tag;
  const textStyle = tone === "sage" ? styles.tagSageText : tone === "parchment" ? styles.tagParchmentText : styles.tagText;
  return (
    <View style={style}>
      <Text style={textStyle}>{children.toUpperCase()}</Text>
    </View>
  );
}

export function ProgressBar({ progress, color = palette.parchment }: { progress: number; color?: string }) {
  return (
    <View style={styles.progressTrack}>
      <View style={[styles.progressFill, { width: `${Math.min(100, Math.max(0, progress * 100))}%`, backgroundColor: color }]} />
    </View>
  );
}

export function SectionHeading({ eyebrow, title, action, onAction }: { eyebrow?: string; title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeading}>
      <View>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      {action ? (
        <Pressable onPress={onAction} hitSlop={10}>
          <Text style={styles.sectionAction}>{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function EmptyState({ icon, title, detail }: { icon: keyof typeof MaterialIcons.glyphMap; title: string; detail: string }) {
  return (
    <Surface style={styles.emptyState}>
      <MaterialIcons name={icon} size={28} color={palette.parchment} />
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyDetail}>{detail}</Text>
    </Surface>
  );
}

export const styles = StyleSheet.create({
  surface: {
    backgroundColor: palette.surface,
    borderColor: palette.border,
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
  },
  eyebrow: {
    color: palette.muted,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.6,
  },
  primaryButton: {
    minHeight: 48,
    paddingHorizontal: 18,
    borderRadius: 16,
    backgroundColor: palette.parchment,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryButtonText: {
    color: palette.background,
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.2,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: palette.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: palette.surface,
  },
  pressed: {
    opacity: 0.76,
    transform: [{ scale: 0.98 }],
  },
  tag: {
    alignSelf: "flex-start",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
    backgroundColor: palette.surfaceSoft,
  },
  tagText: { color: palette.muted, fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  tagSage: { alignSelf: "flex-start", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5, backgroundColor: palette.sageSoft },
  tagSageText: { color: palette.sage, fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  tagParchment: { alignSelf: "flex-start", borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5, backgroundColor: "#3A3327" },
  tagParchmentText: { color: palette.parchment, fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  progressTrack: { height: 6, borderRadius: 6, overflow: "hidden", backgroundColor: palette.surfaceSoft },
  progressFill: { height: "100%", borderRadius: 6 },
  sectionHeading: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 12 },
  sectionTitle: { color: palette.text, fontSize: 21, fontWeight: "800", marginTop: 5, letterSpacing: -0.3 },
  sectionAction: { color: palette.parchment, fontSize: 12, fontWeight: "800", paddingBottom: 3 },
  emptyState: { alignItems: "center", paddingVertical: 28, gap: 8 },
  emptyTitle: { color: palette.text, fontSize: 16, fontWeight: "800" },
  emptyDetail: { color: palette.muted, fontSize: 13, textAlign: "center", lineHeight: 19, maxWidth: 260 },
});
