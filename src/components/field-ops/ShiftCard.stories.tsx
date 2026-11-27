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
  title: 'Al-Qaed/Field Ops/Shift Card',
  component: ShiftCard,
  decorators: [(S) => <Phone><S /></Phone>],
} satisfies Meta<typeof ShiftCard>;
export default meta;
type Story = StoryObj;

export const Shift: Story = {
  name: 'Shift card & online toggle',
  render: function R() {
    const [s, setS] = useState<'off' | 'on'>('off');
    return (
      <Stack className="gap-4">
        <ShiftCard state={s} elapsed={s === 'on' ? 4 * 3600 + 12 * 60 : 0} visits={s === 'on' ? 7 : 0} distanceKm={s === 'on' ? 18.4 : 0} onStart={() => setS('on')} onEnd={() => setS('off')} />
        <ShiftCard state="paused" elapsed={2 * 3600} visits={4} distanceKm={9.2} />
        <Row><OnlineToggle state="online" /><OnlineToggle state="offline" /><OnlineToggle state="syncing" /></Row>
      </Stack>
    );
  },
  play: async ({ canvasElement }) => {
    const start = within(canvasElement).getAllByRole('button')[0];
    await userEvent.click(start);
    await expect(within(canvasElement).getAllByRole('button')[0]).toHaveTextContent(/إنهاء|End/);
  },
};
