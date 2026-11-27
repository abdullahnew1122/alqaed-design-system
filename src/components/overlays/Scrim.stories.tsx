import type { Meta, StoryObj } from '@storybook/react-vite';
import { Scrim, BottomSheet } from './Overlays';
import { AppBar, StatusBar } from '../navigation/AppShell';
import { KPICard } from '../dashboards/Dashboards';
import { Phone } from '../../stories/helpers';
import { useT } from '../../i18n';

const meta = {
  title: 'Components/Overlays/Scrim',
  component: Scrim,
  parameters: { docs: { description: { component: 'Backdrop that dims the screen behind a bottom sheet or dialog. Tapping it closes the overlay. Uses the `bg/scrim` token (48% black in light, 64% in dark).' } } },
} satisfies Meta<typeof Scrim>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OverScreen: Story = {
  name: 'Scrim over a screen',
  render: function R() {
    const t = useT();
    return (
      <Phone className="relative h-[640px] overflow-hidden rounded-xl bg-canvas">
        <StatusBar />
        <AppBar type="home" notifications={2} />
        <div className="grid grid-cols-2 gap-3 p-4">
          <KPICard label={t('kpi/visits-today')} value={86} delta={9} />
          <KPICard label={t('kpi/coded')} value={14} delta={-3} />
        </div>
        <Scrim>
          <BottomSheet inline title={t('nav/merchants')} className="w-full">
            <p className="type-body-md text-fg-secondary">{t('sample/merchant')}</p>
          </BottomSheet>
        </Scrim>
      </Phone>
    );
  },
};
