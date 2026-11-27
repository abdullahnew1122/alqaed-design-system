import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within, fn } from 'storybook/test';
import { useState } from 'react';
import { MerchantCard, MerchantHeader } from './Merchant';
import { ShiftCard, OnlineToggle } from './Shift';
import { VisitCard, CodingRequestCard, ApprovalBar, PhotoTile, LocationField, Timeline } from './Visits';
import { Stepper } from '../navigation/Stepper';
import { TextField } from '../forms/TextField';
import { Button } from '../actions/Button';
import { RadioGroup, RadioCard } from '../selection/Radio';
import { Section, Stack, Row, Phone } from '../../stories/helpers';
import { useT } from '../../i18n';
import { Store, Warehouse, Tractor } from 'lucide-react';

const meta = {
  title: 'Al-Qaed/Field Ops/Composition · Register Merchant',
  component: MerchantCard,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof MerchantCard>;
export default meta;
type Story = StoryObj;

export const RegisterFlow: Story = {
  name: 'Composition · register merchant',
  render: function R() {
    const t = useT();
    const [step, setStep] = useState(0);
    const steps = [t('step/merchant'), t('step/location'), t('step/photos'), t('step/review')];
    return (
      <div className="flex flex-col gap-6 rounded-xl bg-surface p-5">
        <Stepper steps={steps} current={step} />
        {step === 0 && (
          <div className="flex flex-col gap-4">
            <TextField label={t('field/shop-name')} placeholder={t('field/placeholder')} isRequired />
            <RadioGroup label={t('field/merchant-type')} orientation="horizontal" defaultValue="t2">
              <RadioCard value="t2" icon={<Store />}>T2</RadioCard><RadioCard value="t3" icon={<Warehouse />}>T3</RadioCard><RadioCard value="farm" icon={<Tractor />}>{t('merchant/farm')}</RadioCard>
            </RadioGroup>
          </div>
        )}
        {step === 1 && <LocationField state="located" />}
        {step === 2 && <Row><PhotoTile state="uploaded" /><PhotoTile state="uploading" /><PhotoTile state="empty" /></Row>}
        {step === 3 && <MerchantCard status="registered" />}
        <div className="flex gap-3">
          {step > 0 && <Button variant="secondary" className="flex-1" onPress={() => setStep((s) => s - 1)}>{t('action/back')}</Button>}
          <Button className="flex-[2]" onPress={() => setStep((s) => Math.min(3, s + 1))}>{step === 3 ? t('action/save') : t('action/next')}</Button>
        </div>
      </div>
    );
  },
};
