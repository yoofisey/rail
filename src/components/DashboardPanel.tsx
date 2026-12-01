import { ScrollView, Text, View } from 'react-native';
import { spacing } from '@/theme/tokens';
import { Chip, MetaRow, useRailStyles } from './ui';

const roles = ['pastor', 'treasurer', 'auditor'] as const;
export type LedgerRole = (typeof roles)[number];

const records = [
  { fund: 'Tithe', amount: 'GH₵ 800', status: 'Paid' },
  { fund: 'Offering', amount: 'GH₵ 350', status: 'Pending' },
  { fund: 'Building', amount: 'GH₵ 400', status: 'Paid' },
];

interface DashboardPanelProps {
  role: LedgerRole;
  onRoleChange: (role: LedgerRole) => void;
}

export default function DashboardPanel({ role, onRoleChange }: DashboardPanelProps) {
  const styles = useRailStyles();
  const note = role === 'auditor'
    ? 'Read only, access logged.'
    : role === 'pastor'
      ? 'Totals only for this role.'
      : 'Sample records. Role views are illustrative.';

  return (
    <View>
      <Text style={styles.sectionTitle}>One ledger, three honest views.</Text>
      <Text style={styles.body}>
        Pastor sees totals, treasurer sees records, auditor reads with a log.
      </Text>

      <View style={styles.gapMd} />

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={styles.horizontalChips}>
          {roles.map((name) => (
            <Chip
              key={name}
              label={name}
              selected={role === name}
              onPress={() => onRoleChange(name)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.gapMd} />

      {role === 'pastor' ? (
        <View style={styles.cardRaised}>
          <MetaRow label="Total shown to pastor" value="GH₵ 1,550" strong />
        </View>
      ) : (
        <View style={styles.card}>
          {records.map((record) => (
            <View key={record.fund} style={styles.listCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.bodyStrong}>{record.fund}</Text>
                <Text style={styles.metaValueStrong}>{record.amount}</Text>
              </View>
              <View style={styles.gapSm} />
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{record.status}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <Text style={[styles.muted, { marginTop: spacing.md }]}>{note}</Text>
    </View>
  );
}
