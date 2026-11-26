import type React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { useState } from 'react';
import { Store, Tractor, Warehouse, Calendar, CalendarDays, CalendarRange } from 'lucide-react';
import { Checkbox, CheckboxGroup } from './Checkbox';
import { RadioGroup, Radio, RadioCard } from './Radio';
import { Switch } from './Switch';
import { Slider } from './Slider';
import { SegmentedControl } from './SegmentedControl';
import { ChipGroup } from './Chip';
import { Section, Stack, Row } from '../../stories/helpers';
import { useT } from '../../i18n';

const meta = {
  title: 'Components/Selection/Selection Controls',
  component: Checkbox,
  subcomponents: { CheckboxGroup, RadioGroup, Radio, RadioCard, Switch, Slider, SegmentedControl, ChipGroup } as Record<string, React.ComponentType<any>>,
  parameters: { docs: { description: { component: 'Checkbox, check list, radio, radio card, switch, slider, segmented control and chips (Figma `03 · Selection Controls`). Figma `Checkbox` (Off / On / Indeterminate × Default / Disabled × RTL/LTR). Space toggles; the whole row is the 48px touch target.' } } },
  args: { children: 'موافق على الشروط والأحكام' },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const cb = within(canvasElement).getByRole('checkbox');
    await userEvent.click(cb);
    await expect(cb).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(cb).not.toBeChecked();
  },
};

export const States: Story = {
  render: (args) => (
    <Stack className="gap-1">
      <Checkbox {...args}>Off</Checkbox>
      <Checkbox {...args} defaultSelected>On</Checkbox>
      <Checkbox {...args} isIndeterminate>Indeterminate</Checkbox>
      <Checkbox {...args} isInvalid>Invalid</Checkbox>
      <Checkbox {...args} isDisabled>Disabled</Checkbox>
      <Checkbox {...args} isDisabled defaultSelected>Disabled + on</Checkbox>
      <Checkbox {...args} description="هتوصلك رسالة على الموبايل عند كل هدية">مع وصف</Checkbox>
      <Checkbox {...args} size="sm">Small</Checkbox>
    </Stack>
  ),
};

export const CheckList: Story = {
  name: 'Check list (group + select all)',
  render: function R() {
    const all = ['بادي 50 كيلو', 'بادي 100 كيلو', 'علف تسمين', 'علف بادي ناعم'];
    const [sel, setSel] = useState<string[]>(['بادي 50 كيلو']);
    return (
      <div className="flex max-w-[358px] flex-col rounded-xl bg-surface p-4">
        <Checkbox isSelected={sel.length === all.length} isIndeterminate={sel.length > 0 && sel.length < all.length} onChange={(v) => setSel(v ? all : [])} className="border-b border-line-subtle font-bold">اختيار الكل</Checkbox>
        <CheckboxGroup aria-label="المنتجات" value={sel} onChange={setSel}>
          {all.map((p) => <Checkbox key={p} value={p}>{p}</Checkbox>)}
        </CheckboxGroup>
      </div>
    );
  },
};

export const RadioList: StoryObj<typeof RadioGroup> = {
  name: 'Radio group',
  render: function R() {
    const t = useT();
    return (
      <Row className="items-start gap-12">
        <RadioGroup label={t('field/merchant-type')} defaultValue="t2">
          <Radio value="t2">T2</Radio>
          <Radio value="t3">T3</Radio>
          <Radio value="farm">{t('merchant/farm')}</Radio>
          <Radio value="x" isDisabled>Disabled</Radio>
        </RadioGroup>
        <RadioGroup label="Invalid" isInvalid errorMessage={t('field/error')}>
          <Radio value="a">{t('sample/option')} 1</Radio>
          <Radio value="b">{t('sample/option')} 2</Radio>
        </RadioGroup>
        <RadioGroup label="Horizontal" orientation="horizontal" defaultValue="w">
          <Radio value="d">{t('tab/today')}</Radio>
          <Radio value="w">{t('tab/week')}</Radio>
          <Radio value="m">{t('tab/month')}</Radio>
        </RadioGroup>
      </Row>
    );
  },
  play: async ({ canvasElement }) => {
    const radios = within(canvasElement).getAllByRole('radio');
    await userEvent.click(radios[1]);
    await expect(radios[1]).toBeChecked();
  },
};

export const RadioCards: StoryObj<typeof RadioGroup> = {
  name: 'Radio cards',
  render: function R() {
    const t = useT();
    return (
      <RadioGroup label={t('field/merchant-type')} orientation="horizontal" defaultValue="t3" className="max-w-[420px]">
        <RadioCard value="t2" icon={<Store />} description="تاجر جملة">T2</RadioCard>
        <RadioCard value="t3" icon={<Warehouse />} description="تاجر تجزئة">T3</RadioCard>
        <RadioCard value="farm" icon={<Tractor />} description="مزرعة مباشرة">{t('merchant/farm')}</RadioCard>
      </RadioGroup>
    );
  },
};

export const Switches: StoryObj<typeof Switch> = {
  name: 'Switch',
  render: () => (
    <Stack className="gap-1">
      <Switch>الإشعارات</Switch>
      <Switch defaultSelected>متصل الآن</Switch>
      <Switch size="sm" defaultSelected>Small</Switch>
      <Switch isDisabled>Disabled</Switch>
      <Switch isDisabled defaultSelected>Disabled + on</Switch>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const sw = within(canvasElement).getAllByRole('switch')[0];
    await userEvent.click(sw);
    await expect(sw).toBeChecked();
  },
};

export const SliderStory: StoryObj<typeof Slider> = {
  name: 'Slider',
  render: function R() {
    const t = useT();
    return (
      <Stack className="max-w-[358px] gap-8">
        <Slider label={t('kpi/distance')} unit={t('unit/km')} defaultValue={5} minValue={1} maxValue={20} />
        <Slider label="Disabled" defaultValue={12} maxValue={20} isDisabled />
      </Stack>
    );
  },
};

export const Segmented: StoryObj<typeof SegmentedControl> = {
  name: 'Segmented control',
  render: function R() {
    const t = useT();
    return (
      <Stack className="max-w-[390px] gap-4">
        <SegmentedControl aria-label="period" items={[{ id: 'd', label: t('tab/today'), icon: <Calendar /> }, { id: 'w', label: t('tab/week'), icon: <CalendarDays /> }, { id: 'm', label: t('tab/month'), icon: <CalendarRange /> }]} />
        <SegmentedControl aria-label="team" items={[{ id: 'mk', label: t('tab/marketing') }, { id: 'sl', label: t('tab/sales') }]} />
      </Stack>
    );
  },
};

export const Chips: StoryObj<typeof ChipGroup> = {
  name: 'Chip',
  render: function R() {
    const t = useT();
    const [items, setItems] = useState([{ id: 'reg', label: t('status/registered') }, { id: 'pen', label: t('status/pending') }, { id: 'cod', label: t('status/coded') }, { id: 't2', label: 'T2' }]);
    return (
      <Stack>
        <Section title="Selectable"><ChipGroup aria-label="filters" items={[{ id: 'reg', label: t('status/registered') }, { id: 'pen', label: t('status/pending') }, { id: 'cod', label: t('status/coded') }]} defaultSelectedKeys={['pen']} /></Section>
        <Section title="Closable"><ChipGroup aria-label="active filters" selectionMode="none" isClosable items={items} onRemove={(keys) => setItems((it) => it.filter((i) => !keys.has(i.id)))} /></Section>
      </Stack>
    );
  },
};
