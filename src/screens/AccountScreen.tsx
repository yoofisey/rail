import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import {
  Avatar,
  Button,
  Field,
  MetaRow,
  ScreenHeader,
  ScreenShell,
  SegmentedControl,
  ToggleRow,
  useRailStyles,
} from '@/components/ui';
import {
  clearMember,
  initials,
  loadMember,
  newMember,
  saveMember,
  validateEmail,
  validateName,
  type Member,
  type ThemeChoice,
} from '@/lib/account';
import { useRailTheme } from '@/theme/ThemeProvider';

const themes = [
  { label: 'System', value: 'system' },
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
] as const;

export default function AccountScreen() {
  const styles = useRailStyles();
  const { choice, setChoice } = useRailTheme();
  const [member, setMember] = useState<Member | null>(null);
  const [form, setForm] = useState(() => {
    const fresh = newMember();
    return { name: fresh.name, email: fresh.email, remember: fresh.remember };
  });
  const [errors, setErrors] = useState({ name: '', email: '' });
  const [editing, setEditing] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    let live = true;
    void loadMember().then((existing) => {
      if (!live) return;
      setMember(existing);
      if (existing) {
        setForm({
          name: existing.name,
          email: existing.email,
          remember: existing.remember,
        });
      }
    });
    return () => {
      live = false;
    };
  }, []);

  const submit = async () => {
    const nameError = validateName(form.name);
    const emailError = validateEmail(form.email);
    setErrors({ name: nameError, email: emailError });
    if (nameError || emailError) {
      setStatus('Check the highlighted fields.');
      return;
    }

    const next: Member = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      remember: form.remember,
      reminders: member?.reminders ?? false,
    };
    setMember(next);
    await saveMember(next);
    setEditing(false);
    setStatus(next.remember ? 'Profile saved on this device.' : 'Profile kept for this session only.');
  };

  const startEdit = () => {
    setForm({
      name: member?.name ?? '',
      email: member?.email ?? '',
      remember: member?.remember ?? true,
    });
    setErrors({ name: '', email: '' });
    setEditing(true);
    setStatus('');
  };

  const cancelEdit = () => {
    setEditing(false);
    setErrors({ name: '', email: '' });
    setStatus('');
  };

  const signOut = async () => {
    await clearMember();
    setMember(null);
    setForm(newMember());
    setErrors({ name: '', email: '' });
    setEditing(false);
    setStatus('Profile cleared.');
  };

  const toggleReminders = async () => {
    if (!member) return;
    const next = { ...member, reminders: !member.reminders };
    setMember(next);
    await saveMember(next);
    setStatus(next.remember ? 'Preference saved on this device.' : 'Preference kept for this session only.');
  };

  const changeTheme = (next: ThemeChoice) => {
    setChoice(next);
    setStatus('Theme preference updated.');
  };

  return (
    <ScreenShell
      header={
        <ScreenHeader
          title="Your account"
          subtitle="A local profile for this app. No server account is created and no email is sent."
        />
      }
    >
      {member && !editing ? (
        <View style={styles.card}>
          <View style={styles.row}>
            <Avatar initials={initials(member.name)} />
            <View style={styles.headerCopy}>
              <Text style={styles.bodyStrong}>{member.name}</Text>
              <Text style={styles.muted}>{member.email}</Text>
            </View>
          </View>
          <View style={styles.gapMd} />
          <MetaRow label="Stored" value={member.remember ? 'On this device' : 'This session only'} />
          <MetaRow label="Giving reminders" value={member.reminders ? 'On' : 'Off'} />
          <View style={styles.actionRow}>
            <Button compact label="Edit profile" variant="quiet" onPress={startEdit} />
            <Button compact label="Sign out" variant="quiet" onPress={() => void signOut()} />
          </View>
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            {editing ? 'Edit profile' : 'Create your local profile'}
          </Text>
          <View style={styles.gapMd} />
          <Field
            label="Full name"
            value={form.name}
            onChangeText={(value) => {
              setForm({ ...form, name: value });
              setErrors({ ...errors, name: '' });
            }}
            error={errors.name}
            helper={errors.name || 'Used for your initials and greeting.'}
            autoCapitalize="words"
            textContentType="name"
          />
          <View style={styles.gapMd} />
          <Field
            label="Email address"
            value={form.email}
            onChangeText={(value) => {
              setForm({ ...form, email: value });
              setErrors({ ...errors, email: '' });
            }}
            error={errors.email}
            helper={errors.email || 'Stored locally. No email is sent.'}
            keyboardType="email-address"
            autoCapitalize="none"
            textContentType="emailAddress"
          />
          <View style={styles.gapMd} />
          <ToggleRow
            label="Keep this profile on this device"
            value={form.remember}
            onChange={() => setForm({ ...form, remember: !form.remember })}
          />
          <View style={styles.actionRow}>
            <Button
              compact
              label={editing ? 'Save changes' : 'Continue locally'}
              onPress={() => void submit()}
            />
            {editing ? (
              <Button compact label="Cancel" variant="quiet" onPress={cancelEdit} />
            ) : null}
          </View>
          <View style={styles.gapMd} />
          <Text style={styles.muted}>Local demo only. No account is created on a server.</Text>
        </View>
      )}

      <View style={styles.gapMd} />

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.gapMd} />
        <Text style={styles.label}>Theme</Text>
        <Text style={styles.helper}>Follow your device or keep one theme.</Text>
        <View style={styles.gapSm} />
        <SegmentedControl options={themes} value={choice} onChange={changeTheme} />
        <View style={styles.gapMd} />
        <ToggleRow
          label="Giving reminders"
          description="Preference only. No reminders are sent."
          value={member?.reminders ?? false}
          onChange={() => void toggleReminders()}
          disabled={!member}
        />
      </View>

      <View style={styles.gapMd} />
      <Text accessibilityLabel={status ? `Account status: ${status}` : undefined} style={styles.muted}>
        {status}
      </Text>
    </ScreenShell>
  );
}
