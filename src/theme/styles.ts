import { StyleSheet } from 'react-native';
import { fonts, radius, spacing, type RailColors } from './tokens';

export function makeRailStyles(colors: RailColors) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.bg,
    },
    scrollContent: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      paddingBottom: spacing.xxxl,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.xl,
    },
    headerCopy: {
      flex: 1,
    },
    headerTitle: {
      fontFamily: fonts.displayMedium,
      fontSize: 28,
      lineHeight: 34,
      color: colors.text,
    },
    headerSubtitle: {
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    hero: {
      backgroundColor: colors.hero,
      borderRadius: radius.lg,
      padding: spacing.xl,
      marginBottom: spacing.lg,
    },
    heroTitle: {
      fontFamily: fonts.displayMedium,
      fontSize: 34,
      lineHeight: 40,
      color: colors.onHero,
    },
    heroLede: {
      fontFamily: fonts.body,
      fontSize: 15,
      lineHeight: 22,
      color: colors.onHeroMuted,
      marginTop: spacing.md,
    },
    heroActions: {
      gap: spacing.sm,
      marginTop: spacing.xl,
    },
    sectionTitle: {
      fontFamily: fonts.displayMedium,
      fontSize: 22,
      lineHeight: 28,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    body: {
      fontFamily: fonts.body,
      fontSize: 14,
      lineHeight: 21,
      color: colors.textSecondary,
    },
    bodyStrong: {
      fontFamily: fonts.bodyMedium,
      fontSize: 14,
      lineHeight: 21,
      color: colors.text,
    },
    muted: {
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 18,
      color: colors.textSecondary,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.lg,
      marginBottom: spacing.md,
    },
    cardRaised: {
      backgroundColor: colors.surfaceRaised,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.lg,
      marginBottom: spacing.md,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    rowBetween: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    actionStack: {
      gap: spacing.sm,
      marginTop: spacing.md,
    },
    actionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      marginTop: spacing.md,
    },
    gapSm: {
      height: spacing.sm,
    },
    gapMd: {
      height: spacing.md,
    },
    figure: {
      fontFamily: fonts.displayMedium,
      fontSize: 42,
      lineHeight: 48,
      color: colors.text,
      marginBottom: spacing.md,
    },
    label: {
      fontFamily: fonts.bodyMedium,
      fontSize: 13,
      color: colors.text,
      marginBottom: spacing.sm,
    },
    helper: {
      fontFamily: fonts.body,
      fontSize: 12,
      lineHeight: 18,
      color: colors.textSecondary,
      marginTop: spacing.sm,
    },
    errorText: {
      fontFamily: fonts.bodyMedium,
      fontSize: 12,
      lineHeight: 18,
      color: colors.danger,
      marginTop: spacing.sm,
    },
    input: {
      backgroundColor: colors.surfaceRaised,
      borderColor: colors.border,
      borderRadius: radius.sm,
      borderWidth: 1,
      color: colors.text,
      fontFamily: fonts.body,
      fontSize: 16,
      minHeight: 48,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    inputError: {
      borderColor: colors.danger,
    },
    inputFocused: {
      borderColor: colors.accentStroke,
    },
    inputDisabled: {
      opacity: 0.7,
    },
    button: {
      alignItems: 'center',
      alignSelf: 'stretch',
      backgroundColor: colors.primary,
      borderColor: colors.primary,
      borderRadius: radius.pill,
      borderWidth: 1,
      flexDirection: 'row',
      gap: spacing.sm,
      justifyContent: 'center',
      minHeight: 48,
      paddingHorizontal: spacing.xl,
    },
    buttonPrimary: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    buttonQuiet: {
      backgroundColor: 'transparent',
      borderColor: colors.border,
    },
    buttonDanger: {
      backgroundColor: colors.danger,
      borderColor: colors.danger,
    },
    buttonText: {
      fontFamily: fonts.bodyMedium,
      fontSize: 15,
      color: colors.onPrimary,
    },
    buttonTextQuiet: {
      color: colors.text,
    },
    buttonTextDanger: {
      color: colors.onPrimary,
    },
    buttonDisabled: {
      opacity: 0.55,
    },
    buttonCompact: {
      flex: 1,
      paddingHorizontal: spacing.md,
    },
    buttonFocused: {
      borderColor: colors.accentStroke,
    },
    buttonPressed: {
      opacity: 0.88,
    },
    iconButton: {
      alignItems: 'center',
      borderColor: colors.border,
      borderRadius: radius.pill,
      borderWidth: 1,
      height: 40,
      justifyContent: 'center',
      marginRight: spacing.md,
      width: 40,
    },
    iconButtonText: {
      color: colors.text,
      fontFamily: fonts.bodyMedium,
      fontSize: 20,
      lineHeight: 22,
    },
    chip: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: radius.pill,
      borderWidth: 1,
      justifyContent: 'center',
      minHeight: 40,
      paddingHorizontal: spacing.md,
    },
    chipSelected: {
      backgroundColor: colors.surfaceRaised,
      borderColor: colors.accentStroke,
    },
    chipText: {
      color: colors.textSecondary,
      fontFamily: fonts.bodyMedium,
      fontSize: 13,
    },
    chipTextSelected: {
      color: colors.text,
    },
    chipFocused: {
      borderColor: colors.accentStroke,
    },
    horizontalChips: {
      flexDirection: 'row',
      gap: spacing.sm,
      paddingRight: spacing.lg,
    },
    segmented: {
      backgroundColor: colors.surfaceRaised,
      borderRadius: radius.pill,
      flexDirection: 'row',
      padding: spacing.xs,
    },
    segment: {
      alignItems: 'center',
      borderRadius: radius.pill,
      flex: 1,
      justifyContent: 'center',
      minHeight: 40,
    },
    segmentSelected: {
      backgroundColor: colors.surface,
    },
    segmentText: {
      color: colors.textSecondary,
      fontFamily: fonts.bodyMedium,
      fontSize: 13,
    },
    segmentTextSelected: {
      color: colors.text,
    },
    segmentFocused: {
      borderColor: colors.accentStroke,
      borderWidth: 1,
    },
    metaRow: {
      borderBottomColor: colors.border,
      borderBottomWidth: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingVertical: spacing.md,
    },
    metaLabel: {
      color: colors.textSecondary,
      fontFamily: fonts.body,
      fontSize: 13,
    },
    metaValue: {
      color: colors.text,
      fontFamily: fonts.bodyMedium,
      fontSize: 14,
      textAlign: 'right',
    },
    metaValueStrong: {
      color: colors.text,
      fontFamily: fonts.displayMedium,
      fontSize: 18,
      textAlign: 'right',
    },
    statusPanel: {
      backgroundColor: colors.surfaceRaised,
      borderRadius: radius.sm,
      borderColor: colors.border,
      borderWidth: 1,
      padding: spacing.md,
    },
    statusPanelError: {
      borderColor: colors.danger,
    },
    statusTitle: {
      color: colors.text,
      fontFamily: fonts.bodyMedium,
      fontSize: 14,
      marginBottom: spacing.xs,
    },
    statusText: {
      color: colors.textSecondary,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
    skeletonRow: {
      backgroundColor: colors.surfaceRaised,
      borderRadius: radius.sm,
      height: 52,
      marginBottom: spacing.sm,
    },
    focusSurface: {
      backgroundColor: colors.surfaceRaised,
    },
    toggleTrack: {
      alignItems: 'center',
      backgroundColor: colors.border,
      borderRadius: radius.pill,
      flexDirection: 'row',
      height: 28,
      padding: 3,
      width: 48,
    },
    toggleTrackOn: {
      backgroundColor: colors.success,
    },
    toggleThumb: {
      backgroundColor: colors.surface,
      borderRadius: radius.pill,
      height: 22,
      width: 22,
    },
    toggleCopy: {
      flex: 1,
      marginRight: spacing.md,
    },
    progressRow: {
      flexDirection: 'row',
      gap: spacing.sm,
      marginBottom: spacing.lg,
    },
    progressItem: {
      flex: 1,
    },
    progressBar: {
      backgroundColor: colors.border,
      borderRadius: 2,
      height: 4,
      marginBottom: spacing.sm,
    },
    progressBarActive: {
      backgroundColor: colors.accent,
    },
    progressLabel: {
      color: colors.textSecondary,
      fontFamily: fonts.body,
      fontSize: 11,
    },
    progressLabelActive: {
      color: colors.text,
      fontFamily: fonts.bodyMedium,
    },
    avatar: {
      alignItems: 'center',
      backgroundColor: colors.hero,
      borderRadius: 24,
      height: 48,
      justifyContent: 'center',
      width: 48,
    },
    avatarText: {
      color: colors.onHero,
      fontFamily: fonts.displayMedium,
      fontSize: 18,
    },
    separator: {
      height: spacing.sm,
    },
    listCard: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: radius.sm,
      borderWidth: 1,
      padding: spacing.md,
    },
    badge: {
      alignItems: 'center',
      backgroundColor: colors.surfaceRaised,
      borderRadius: radius.pill,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
    },
    badgeText: {
      color: colors.textSecondary,
      fontFamily: fonts.bodyMedium,
      fontSize: 11,
    },
    notePanel: {
      backgroundColor: colors.surfaceRaised,
      borderRadius: radius.sm,
      padding: spacing.md,
    },
    sampleCard: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: radius.sm,
      borderWidth: 1,
      marginBottom: spacing.sm,
      padding: spacing.md,
    },
    sampleFigure: {
      color: colors.text,
      fontFamily: fonts.displayMedium,
      fontSize: 19,
      lineHeight: 25,
      marginBottom: spacing.xs,
    },
    sampleNote: {
      color: colors.textSecondary,
      fontFamily: fonts.body,
      fontSize: 13,
      lineHeight: 19,
    },
  });
}

export type RailStyles = ReturnType<typeof makeRailStyles>;
