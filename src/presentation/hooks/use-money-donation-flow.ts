import { useState } from 'react';
import type { MuralBrick } from '@/domain/entities/mural-brick';
import type { DonationFrequency, PaymentMethod } from '@/domain/entities/money-donation';
import { resolveDonationAmount } from '@/domain/services/donation-amount';
import { isRecurring, nextMonthlyChargeDate } from '@/domain/services/recurring-charge';
import {
  DEFAULT_DONATION_AMOUNT,
  DEFAULT_DONATION_FREQUENCY,
} from '@/presentation/config/money-donation';
import { useDependencies } from '@/presentation/providers/dependencies-provider';

export type MoneyDonationStep = 'form' | 'payment' | 'success';

export interface MoneyDonorFields {
  name: string;
  email: string;
  message: string;
}

interface UseMoneyDonationFlowParams {
  initialAmount: number;
  onBrickCreated: (brick: MuralBrick) => void;
}

export function useMoneyDonationFlow({
  initialAmount,
  onBrickCreated,
}: UseMoneyDonationFlowParams) {
  const { registerMoneyDonation } = useDependencies();

  const [step, setStep] = useState<MoneyDonationStep>('form');
  const [selectedAmount, setSelectedAmount] = useState(
    initialAmount || DEFAULT_DONATION_AMOUNT,
  );
  const [customAmount, setCustomAmount] = useState('');
  const [donor, setDonor] = useState<MoneyDonorFields>({ name: '', email: '', message: '' });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');
  const [frequency, setFrequency] = useState<DonationFrequency>(DEFAULT_DONATION_FREQUENCY);
  const [showOnMural, setShowOnMural] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const finalAmount = resolveDonationAmount(selectedAmount, customAmount);
  const recurring = isRecurring(frequency);
  const [nextChargeDate] = useState(() => nextMonthlyChargeDate(new Date()));

  const selectPresetAmount = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const updateDonor = (field: keyof MoneyDonorFields, value: string) => {
    setDonor((current) => ({ ...current, [field]: value }));
  };

  const confirmForm = () => setStep('payment');

  const confirmPayment = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const { brick } = await registerMoneyDonation.execute({
        amount: finalAmount,
        donorName: donor.name,
        donorEmail: donor.email,
        message: donor.message,
        paymentMethod,
        frequency,
        showOnMural,
      });
      if (brick) onBrickCreated(brick);
      setStep('success');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    step,
    selectedAmount,
    customAmount,
    finalAmount,
    donor,
    paymentMethod,
    frequency,
    recurring,
    nextChargeDate,
    showOnMural,
    isSubmitting,
    setCustomAmount,
    setPaymentMethod,
    setFrequency,
    setShowOnMural,
    selectPresetAmount,
    updateDonor,
    confirmForm,
    confirmPayment,
  };
}

export type MoneyDonationFlow = ReturnType<typeof useMoneyDonationFlow>;
