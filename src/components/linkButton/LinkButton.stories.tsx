import type { Meta, StoryObj } from "@storybook/react";
import { LinkButton } from ".";
import "./LinkButton.css";

const meta: Meta<typeof LinkButton> = {
  title: "Components/LinkButton",
  component: LinkButton,
  argTypes: {
    variant: {
      control: "select",
      options: ["solid", "outline", "ghost"],
    },
    href: { control: "text" },
    children: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof LinkButton>;

export const Solid: Story = {
  args: { href: "#", variant: "solid", children: "Click me" },
};

export const Outline: Story = {
  args: { href: "#", variant: "outline", children: "Click me" },
};

export const Ghost: Story = {
  args: { href: "#", variant: "ghost", children: "Click me" },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem" }}>
      <LinkButton href="#">Solid</LinkButton>
      <LinkButton href="#" variant="outline">
        Outline
      </LinkButton>
      <LinkButton href="#" variant="ghost">
        Ghost
      </LinkButton>
    </div>
  ),
};
