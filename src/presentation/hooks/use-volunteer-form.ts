import { useState, type FormEvent } from 'react';
import type { Volunteer } from '@/domain/entities/volunteer';
import { useDependencies } from '@/presentation/providers/dependencies-provider';

const EMPTY_FORM: Volunteer = { name: '', phone: '', email: '', interest: '' };

export function useVolunteerForm() {
  const { registerVolunteer } = useDependencies();

  const [fields, setFields] = useState<Volunteer>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof Volunteer, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const result = await registerVolunteer.execute(fields);
    if (!result.success) return;
    setSubmitted(true);
    setFields(EMPTY_FORM);
  };

  const startNewRegistration = () => setSubmitted(false);

  return { fields, submitted, updateField, submit, startNewRegistration };
}
