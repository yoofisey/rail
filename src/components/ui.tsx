import { useMemo, useState, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRailTheme } from '@/theme/ThemeProvider';
import { makeRailStyles } from '@/theme/styles';

export function useRailStyles() {
  const { colors } = useRailTheme();
  return useMemo(() => makeRailStyles(colors), [colors]);
}

function useFocusState() {
  const [focused, setFocused] = useState(false);
  return {
    focused,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };
}

interface ScreenShellProps {
  children: ReactNode;
  header?: ReactNode;
  scroll?: boolean;
}

export function ScreenShell({ children, header, scroll = true }: ScreenShellProps) {
  const styles = useRailStyles();
  const content = (
    <>
      {header}
      {children}
    </>
  );

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardDismissMode="on-drag"
          keyboardShouldPersistTaps="handled"
        >
          {content}
        </ScrollView>
      ) : (
        <View style={styles.scrollContent}>{content}</View>
      )}
    </SafeAreaView>
  );
}

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  action?: ReactNode;
}

export function ScreenHeader({ title, subtitle, onBack, action }: ScreenHeaderProps) {
  const styles = useRailStyles();
  const backFocus = useFocusState();
  return (
    <View style={styles.headerRow}>
      {onBack ? (
        <Pressable
          accessibilityLabel="Go back"
          accessibilityRole="button"
          onBlur={backFocus.onBlur}
          onFocus={backFocus.onFocus}
          onPress={onBack}
          style={({ pressed }) => [
            styles.iconButton,
            pressed && styles.buttonPressed,
            backFocus.focused && styles.buttonFocused,
          ]}
        >
          <Text style={styles.iconButtonText}>‹</Text>
        </Pressable>
      ) : null}
      <View style={styles.headerCopy}>
        <Text accessibilityRole="header" style={styles.headerTitle}>
          {title}
        </Text>
        {subtitle ? <Text style={styles.headerSubtitle}>{subtitle}</Text> : null}
      </View>
      {action}
    </View>
  );
}

type ButtonVariant = 'primary' | 'quiet' | 'danger';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  compact?: boolean;
  accessibilityLabel?: string;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  compact = false,
  accessibilityLabel,
}: ButtonProps) {
  const styles = useRailStyles();
  const { colors } = useRailTheme();
  const focus = useFocusState();
  const unavailable = disabled || loading;
  const variantStyle = variant === 'quiet'
    ? styles.buttonQuiet
    : variant === 'danger'
      ? styles.buttonDanger
      : styles.buttonPrimary;
  const labelStyle = variant === 'quiet' ? styles.buttonTextQuiet : styles.buttonText;

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="button"
      accessibilityState={{ disabled: unavailable, busy: loading }}
      disabled={unavailable}
      onBlur={focus.onBlur}
      onFocus={focus.onFocus}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variantStyle,
        compact && styles.buttonCompact,
        unavailable && styles.buttonDisabled,
        pressed && styles.buttonPressed,
        focus.focused && styles.buttonFocused,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'quiet' ? colors.text : colors.onPrimary}
          size="small"
        />
      ) : null}
      <Text style={[styles.buttonText, labelStyle]}>{label}</Text>
    </Pressable>
  );
}

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
}

export function Chip({ label, selected, onPress, disabled = false }: ChipProps) {
  const styles = useRailStyles();
  const focus = useFocusState();
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onBlur={focus.onBlur}
      onFocus={focus.onFocus}
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.chipSelected,
        pressed && styles.buttonPressed,
        focus.focused && styles.chipFocused,
      ]}
    >
      <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{label}</Text>
    </Pressable>
  );
}

export interface SegmentOption<T extends string> {
  label: string;
  value: T;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: SegmentedControlProps<T>) {
  const styles = useRailStyles();
  return (
    <View style={styles.segmented}>
      {options.map((option) => (
        <Segment
          key={option.value}
          label={option.label}
          selected={option.value === value}
          onPress={() => onChange(option.value)}
        />
      ))}
    </View>
  );
}

function Segment({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const styles = useRailStyles();
  const focus = useFocusState();
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onBlur={focus.onBlur}
      onFocus={focus.onFocus}
      onPress={onPress}
      style={({ pressed }) => [
        styles.segment,
        selected && styles.segmentSelected,
        pressed && styles.buttonPressed,
        focus.focused && styles.segmentFocused,
      ]}
    >
      <Text style={[styles.segmentText, selected && styles.segmentTextSelected]}>{label}</Text>
    </Pressable>
  );
}

interface ToggleRowProps {
  label: string;
  description?: string;
  value: boolean;
  onChange: () => void;
  disabled?: boolean;
}

export function ToggleRow({
  label,
  description,
  value,
  onChange,
  disabled = false,
}: ToggleRowProps) {
  const styles = useRailStyles();
  const focus = useFocusState();
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      onBlur={focus.onBlur}
      onFocus={focus.onFocus}
      onPress={onChange}
      style={({ pressed }) => [
        styles.rowBetween,
        pressed && styles.buttonPressed,
        focus.focused && styles.focusSurface,
      ]}
    >
      <View style={styles.toggleCopy}>
        <Text style={styles.bodyStrong}>{label}</Text>
        {description ? <Text style={styles.helper}>{description}</Text> : null}
      </View>
      <View
        style={[
          styles.toggleTrack,
          { justifyContent: value ? 'flex-end' : 'flex-start' },
          value && styles.toggleTrackOn,
        ]}
      >
        <View style={styles.toggleThumb} />
      </View>
    </Pressable>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  error?: string;
  helper?: string;
  editable?: boolean;
  maxLength?: number;
  keyboardType?: TextInputProps['keyboardType'];
  autoCapitalize?: TextInputProps['autoCapitalize'];
  textContentType?: TextInputProps['textContentType'];
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  helper,
  editable = true,
  maxLength,
  keyboardType,
  autoCapitalize,
  textContentType,
}: FieldProps) {
  const styles = useRailStyles();
  const [focused, setFocused] = useState(false);
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        accessibilityHint={error || helper}
        accessibilityLabel={label}
        autoCapitalize={autoCapitalize}
        editable={editable}
        keyboardType={keyboardType}
        maxLength={maxLength}
        onBlur={() => setFocused(false)}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        placeholder={placeholder}
        placeholderTextColor={undefined}
        style={[
          styles.input,
          error && styles.inputError,
          focused && styles.inputFocused,
          !editable && styles.inputDisabled,
        ]}
        textContentType={textContentType}
        value={value}
      />
      {error || helper ? (
        <Text style={error ? styles.errorText : styles.helper}>{error || helper}</Text>
      ) : null}
    </View>
  );
}

interface MetaRowProps {
  label: string;
  value: string;
  strong?: boolean;
}

export function MetaRow({ label, value, strong = false }: MetaRowProps) {
  const styles = useRailStyles();
  return (
    <View style={styles.metaRow}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={strong ? styles.metaValueStrong : styles.metaValue}>{value}</Text>
    </View>
  );
}

interface StatusPanelProps {
  title: string;
  message: string;
  error?: boolean;
  children?: ReactNode;
}

export function StatusPanel({ title, message, error = false, children }: StatusPanelProps) {
  const styles = useRailStyles();
  return (
    <View style={[styles.statusPanel, error && styles.statusPanelError]}>
      <Text style={styles.statusTitle}>{title}</Text>
      <Text style={styles.statusText}>{message}</Text>
      {children}
    </View>
  );
}

interface StepProgressProps {
  steps: readonly string[];
  current: string;
}

export function StepProgress({ steps, current }: StepProgressProps) {
  const styles = useRailStyles();
  return (
    <View style={styles.progressRow}>
      {steps.map((step) => {
        const active = step === current;
        return (
          <View accessibilityState={{ selected: active }} key={step} style={styles.progressItem}>
            <View style={[styles.progressBar, active && styles.progressBarActive]} />
            <Text style={[styles.progressLabel, active && styles.progressLabelActive]}>{step}</Text>
          </View>
        );
      })}
    </View>
  );
}

export function SkeletonRows({ count = 3 }: { count?: number }) {
  const styles = useRailStyles();
  return (
    <View accessible accessibilityLabel="Loading local records">
      {Array.from({ length: count }, (_, index) => (
        <View key={index} style={styles.skeletonRow} />
      ))}
    </View>
  );
}

export function Avatar({ initials: value }: { initials: string }) {
  const styles = useRailStyles();
  return (
    <View accessibilityLabel="Profile initials" style={styles.avatar}>
      <Text style={styles.avatarText}>{value || '—'}</Text>
    </View>
  );
}
