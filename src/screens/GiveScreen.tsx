import { useState } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import {
  Button,
  Chip,
  Field,
  MetaRow,
  ScreenHeader,
  ScreenShell,
  SegmentedControl,
  StepProgress,
  ToggleRow,
  useRailStyles,
} from '@/components/ui';
import { formatDate, formatGhs, writeReceipt, type Receipt } from '@/lib/receipts';

const funds = ['Tithe', 'Offering', 'Building'];
const quickAmounts = [100, 200, 500];
const steps = ['Amount', 'Review', 'Recorded'] as const;
type Step = (typeof steps)[number];

export default function GiveScreen() {
  const styles = useRailStyles();
  const params = useLocalSearchParams<{ step?: string }>();
  const requested = params.step;
  const step: Step = requested === 'review'
    ? 'Review'
    : requested === 'recorded'
      ? 'Recorded'
      : 'Amount';

  const [fund, setFund] = useState('Tithe');
  const [frequency, setFrequency] = useState<'once' | 'payday'>('once');
  const [amount, setAmount] = useState('200');
  const [touched, setTouched] = useState(false);
  const [coverFee, setCoverFee] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [receipt, setReceipt] = useState<Receipt | null>(null);

  const payday = frequency === 'payday';
  const parsed = Number(amount.replace(/,/g, ''));
  const invalid = !Number.isFinite(parsed) || parsed < 1 || parsed > 100000;
  const amountError = invalid ? 'Enter an amount from GH₵ 1 to GH₵ 100,000.' : '';
  const displayAmount = payday ? 800 : (invalid ? 0 : parsed);

  const goStep = (next: Step) => {
    router.setParams({ step: next === 'Amount' ? undefined : next.toLowerCase() });
  };

  const review = () => {
    setTouched(true);
    if (invalid) return;
    setSaveError('');
    goStep('Review');
  };

  const record = async () => {
    setSaving(true);
    setSaveError('');
    await new Promise((resolve) => setTimeout(resolve, 400));
    const next: Receipt = {
      id: `local-${Date.now()}`,
      amount: displayAmount,
      fund,
      frequency,
      method: 'Card ending 4242',
      feeCovered: coverFee,
      createdAt: new Date().toISOString(),
    };
    try {
      await writeReceipt(next);
      setReceipt(next);
      goStep('Recorded');
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'The record could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const giveAgain = () => {
    setReceipt(null);
    setSaveError('');
    setTouched(false);
    goStep('Amount');
  };

  return (
    <ScreenShell
      header={
        <ScreenHeader
          title="Give, with no money sent."
          subtitle="Choose a fund and an amount. The review and the record stay on this device."
        />
      }
    >
      <StepProgress steps={steps} current={step} />
      <Text style={styles.muted}>
        Sample screens. Use the giving flow to record a local entry in Activity.
      </Text>
      <View style={styles.gapMd} />

      {step === 'Amount' && (
        <View>
          <View style={styles.cardRaised}>
            <Text style={styles.sectionTitle}>Draft gift</Text>
            <Text style={styles.figure}>{formatGhs(displayAmount)}</Text>
            <MetaRow label="Fund" value={fund} />
            <MetaRow label="Method" value="Card ending 4242" />
          </View>

          <Text style={styles.label}>Fund</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalChips}>
              {funds.map((name) => (
                <Chip
                  key={name}
                  label={name}
                  selected={fund === name}
                  onPress={() => setFund(name)}
                />
              ))}
            </View>
          </ScrollView>

          <View style={styles.gapMd} />
          <Text style={styles.label}>Frequency</Text>
          <SegmentedControl
            options={[
              { label: 'One-time', value: 'once' },
              { label: 'Every payday', value: 'payday' },
            ]}
            value={frequency}
            onChange={(next) => {
              setFrequency(next);
              setTouched(false);
            }}
          />

          <View style={styles.gapMd} />
          <Field
            label="Amount in cedis"
            value={payday ? '800' : amount}
            onChangeText={setAmount}
            editable={!payday}
            keyboardType="decimal-pad"
            error={!payday && touched ? amountError : undefined}
            helper={payday
              ? '10% of the GH₵ 8,000 sample income, every payday.'
              : 'Enter a round amount or use a quick choice.'}
          />

          {!payday && (
            <View style={styles.actionRow}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.horizontalChips}>
                  {quickAmounts.map((value) => (
                    <Chip
                      key={value}
                      label={String(value)}
                      selected={parsed === value}
                      onPress={() => {
                        setAmount(String(value));
                        setTouched(false);
                      }}
                    />
                  ))}
                </View>
              </ScrollView>
            </View>
          )}

          <View style={styles.gapMd} />
          <View style={styles.card}>
            <ToggleRow
              label="Cover the fee"
              value={coverFee}
              onChange={() => setCoverFee((value) => !value)}
            />
            <Text style={styles.helper}>Card ending 4242</Text>
          </View>

          <Button label="Review gift" onPress={review} />
        </View>
      )}

      {step === 'Review' && (
        <View>
          <Text style={styles.sectionTitle}>Review your gift</Text>
          <Text style={styles.body}>Check the details before you record them.</Text>
          <View style={styles.gapMd} />
          <Text style={styles.figure}>{formatGhs(displayAmount)}</Text>
          <View style={styles.card}>
            <MetaRow label="Fund" value={fund} />
            <MetaRow label="Frequency" value={payday ? 'Every payday' : 'One-time'} />
            <MetaRow label="Method" value="Card ending 4242" />
            <MetaRow label="Fee" value={coverFee ? 'Covered' : 'Not covered'} />
          </View>
          <Text style={saveError ? styles.errorText : styles.muted}>
            {saveError || 'Local review only. No payment was sent.'}
          </Text>
          <View style={styles.actionRow}>
            <Button
              compact
              label={saving ? 'Recording…' : 'Record locally'}
              onPress={record}
              loading={saving}
            />
            <Button compact label="Edit gift" variant="quiet" onPress={() => goStep('Amount')} disabled={saving} />
          </View>
        </View>
      )}

      {step === 'Recorded' && receipt && (
        <View>
          <Text style={styles.sectionTitle}>Gift recorded</Text>
          <Text style={styles.body}>Saved on this device. No payment was sent.</Text>
          <View style={styles.gapMd} />
          <Text style={styles.figure}>{formatGhs(receipt.amount)}</Text>
          <View style={styles.card}>
            <MetaRow label="Fund" value={receipt.fund} />
            <MetaRow label="Date" value={formatDate(receipt.createdAt)} />
            <MetaRow label="Method" value={receipt.method} />
          </View>
          <View style={styles.actionRow}>
            <Button compact label="View activity" onPress={() => router.push('/activity')} />
            <Button compact label="Give again" variant="quiet" onPress={giveAgain} />
          </View>
        </View>
      )}

      {step === 'Recorded' && !receipt && (
        <View>
          <Text style={styles.sectionTitle}>No gift recorded here yet</Text>
          <Text style={styles.body}>
            This step needs a gift recorded in the current flow. Local records are in Activity.
          </Text>
          <View style={styles.actionRow}>
            <Button compact label="View activity" onPress={() => router.push('/activity')} />
            <Button compact label="Start a gift" variant="quiet" onPress={giveAgain} />
          </View>
        </View>
      )}
    </ScreenShell>
  );
}
