import { useEffect, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import {
  Button,
  Chip,
  MetaRow,
  ScreenHeader,
  ScreenShell,
  SkeletonRows,
  StatusPanel,
  useRailStyles,
} from '@/components/ui';
import { formatDate, formatGhs, readReceipts, type Receipt } from '@/lib/receipts';

type LoadState = 'loading' | 'ready' | 'error';

export default function ActivityScreen() {
  const styles = useRailStyles();
  const params = useLocalSearchParams<{ fund?: string }>();
  const fundFilter = params.fund ?? 'all';
  const [state, setState] = useState<LoadState>('loading');
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let live = true;
    const timer = setTimeout(() => {
      void readReceipts()
        .then((data) => {
          if (!live) return;
          setReceipts(data);
          setError('');
          setState('ready');
        })
        .catch((caught: unknown) => {
          if (!live) return;
          setError(caught instanceof Error ? caught.message : 'Local records could not be read.');
          setState('error');
        });
    }, 250);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [attempt]);

  const funds = [...new Set(receipts.map((receipt) => receipt.fund))].sort();
  const visible = fundFilter === 'all'
    ? receipts
    : receipts.filter((receipt) => receipt.fund === fundFilter);

  const changeFilter = (value: string) => {
    router.setParams({ fund: value === 'all' ? undefined : value });
  };

  const retry = () => {
    setState('loading');
    setAttempt((value) => value + 1);
  };

  return (
    <ScreenShell
      header={
        <ScreenHeader
          title="Giving activity"
          subtitle="Records you save here stay on this device. No payment or receipt comes from a server."
        />
      }
    >
      <Text style={styles.label}>Fund</Text>
      <ScrollViewChips
        selected={fundFilter}
        funds={funds}
        onChange={changeFilter}
      />

      <View style={styles.gapMd} />
      <Text style={styles.muted}>
        {state === 'ready' ? `${visible.length} local ${visible.length === 1 ? 'record' : 'records'}` : ''}
      </Text>

      <View style={styles.gapMd} />

      {state === 'loading' && <SkeletonRows count={3} />}

      {state === 'error' && (
        <StatusPanel title="Local records could not be read" message={`${error} Nothing was sent or changed.`}>
          <View style={styles.actionStack}>
            <Button compact label="Try again" onPress={retry} />
          </View>
        </StatusPanel>
      )}

      {state === 'ready' && visible.length === 0 && (
        <StatusPanel
          title="No local records yet"
          message="Record a gift to see it here. The entry stays on this device."
        >
          <View style={styles.actionStack}>
            <Button compact label="Record a gift" onPress={() => router.push('/give')} />
          </View>
        </StatusPanel>
      )}

      {state === 'ready' && visible.length > 0 && (
        <View>
          {visible.map((receipt) => (
            <View key={receipt.id} style={styles.card}>
              <MetaRow label="Date" value={formatDate(receipt.createdAt)} />
              <MetaRow label="Fund" value={receipt.fund} />
              <MetaRow label="Amount" value={formatGhs(receipt.amount)} strong />
              <MetaRow
                label="Frequency"
                value={receipt.frequency === 'payday' ? 'Every payday' : 'One-time'}
              />
              <MetaRow label="Method" value={receipt.method} />
            </View>
          ))}
        </View>
      )}
    </ScreenShell>
  );
}

function ScrollViewChips({
  selected,
  funds,
  onChange,
}: {
  selected: string;
  funds: string[];
  onChange: (value: string) => void;
}) {
  const styles = useRailStyles();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.horizontalChips}>
        <Chip label="All funds" selected={selected === 'all'} onPress={() => onChange('all')} />
        {funds.map((fund) => (
          <Chip
            key={fund}
            label={fund}
            selected={selected === fund}
            onPress={() => onChange(fund)}
          />
        ))}
      </View>
    </ScrollView>
  );
}
