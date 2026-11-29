import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MapView, MapPin, PinCluster, PresenceDot, MapControls, MapLegend, RadiusFilter, MapListToggle, EmployeeTrackCard } from './Map';
import { MerchantCard } from '../field-ops/Merchant';
import { BottomSheet } from '../overlays/Overlays';
import { Section, Stack, Row, Phone } from '../../stories/helpers';
import { sx } from '../../i18n';

const meta = {
  title: 'Al-Qaed/Map & Tracking/Employee Track Card',
  component: EmployeeTrackCard,
} satisfies Meta<typeof EmployeeTrackCard>;
export default meta;
type Story = StoryObj;

const kinds = ['merchant-registered', 'merchant-pending', 'merchant-coded', 'employee-marketing', 'employee-sales', 'me'] as const;
export const Employees: Story = {
  name: 'Employee track card',
  render: () => <Phone><Stack className="gap-3"><EmployeeTrackCard presence="online" /><EmployeeTrackCard presence="offline" name={sx('منى سعيد')} role={sx('مندوب مبيعات')} visits={2} /></Stack></Phone>,
};
