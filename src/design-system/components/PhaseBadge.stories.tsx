import type { Meta, StoryObj } from "@storybook/react";
import { PhaseBadge, type PhaseTone } from "./PhaseBadge";

const tones: PhaseTone[] = [
  "awareness",
  "acceptance",
  "processing",
  "reframing",
  "integration",
  "maintenance",
];

const meta: Meta<typeof PhaseBadge> = {
  title: "Design System/PhaseBadge",
  component: PhaseBadge,
  tags: ["autodocs"],
  args: {
    label: "3 min",
    tone: "awareness",
  },
  argTypes: {
    tone: {
      control: "select",
      options: tones,
    },
  },
};

export default meta;

type Story = StoryObj<typeof PhaseBadge>;

export const Playground: Story = {
  render: (args) => <PhaseBadge {...args} />,
};
