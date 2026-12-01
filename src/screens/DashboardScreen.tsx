import { router, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import DashboardPanel, { type LedgerRole } from '@/components/DashboardPanel';
import { ScreenHeader, ScreenShell, useRailStyles } from '@/components/ui';

export default function DashboardScreen() {
  const styles = useRailStyles();
  const params = useLocalSearchParams<{ role?: string }>();
  const requested = params.role;
  const role: LedgerRole = requested === 'treasurer' || requested === 'auditor'
    ? requested
    : 'pastor';

  const choose = (next: LedgerRole) => {
    router.setParams({ role: next === 'pastor' ? undefined : next });
  };

  return (
    <ScreenShell
      header={
        <ScreenHeader
          title="Church ledger"
          subtitle="Three roles, one sample ledger. Each view shows only what that role may see."
          onBack={() => router.back()}
        />
      }
    >
      <DashboardPanel role={role} onRoleChange={choose} />
      <Text style={styles.muted}>
        The role is held in the URL, so a view can be linked or reloaded.
      </Text>
    </ScreenShell>
  );
}
