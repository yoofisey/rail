import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Button, ScreenHeader, ScreenShell, useRailStyles } from '@/components/ui';

const samples = [
  {
    figure: 'Gift reviewed: GH₵ 800 to Rail.',
    note: 'A local record appears in Activity. Nothing was sent.',
  },
  {
    figure: 'Next installment GH₵ 120',
    note: 'Supportive copy, never a countdown.',
  },
  {
    figure: '10% of income = GH₵ 800',
    note: 'Percent and amount stay in step. Saving stops at 100%.',
  },
];

export default function HomeScreen() {
  const styles = useRailStyles();

  return (
    <ScreenShell
      header={
        <ScreenHeader
          title="Rail"
          subtitle="Give with care, record locally."
        />
      }
    >
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Money and faith, in light and dark.</Text>
        <Text style={styles.heroLede}>A quiet system for giving in both themes.</Text>
        <View style={styles.heroActions}>
          <Button label="Give locally" onPress={() => router.push('/give')} />
          <Button label="See activity" variant="quiet" onPress={() => router.push('/activity')} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Three flows share one grammar.</Text>
      <Text style={styles.body}>Give, pledge and plan share a grammar. Sample values.</Text>
      <View style={styles.gapMd} />
      {samples.map((sample) => (
        <View key={sample.figure} style={styles.sampleCard}>
          <Text style={styles.sampleFigure}>{sample.figure}</Text>
          <Text style={styles.sampleNote}>{sample.note}</Text>
        </View>
      ))}

      <View style={styles.gapMd} />

      <View style={styles.cardRaised}>
        <Text style={styles.sectionTitle}>One ledger, three honest views.</Text>
        <Text style={styles.body}>
          Pastor sees totals, treasurer sees records, auditor reads with a log.
        </Text>
        <View style={styles.actionRow}>
          <Button compact label="Open the ledger" onPress={() => router.push('/dashboard')} />
        </View>
      </View>

      <View style={styles.gapMd} />
      <Text style={styles.muted}>
        Sample screens. No payment is sent and no receipt comes from a server.
      </Text>
    </ScreenShell>
  );
}
