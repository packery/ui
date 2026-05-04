import preview from '../../.storybook/preview'
import type { Meta, StoryObj } from '@storybook/react'
import { AArrowDown, type LucideProps } from 'lucide-react'

import { GithubIcon, InstagramIcon, LinkedinIcon, TwitterIcon, XIcon } from './social'

function _Icon(props: LucideProps) {
  return <AArrowDown {...props} />
}

const meta = preview.meta({
  title: 'Icons/Social',
  component: _Icon,
  // subcomponents: {
  //   GithubIcon,
  //   InstagramIcon,
  //   LinkedinIcon,
  //   TwitterIcon,
  //   XIcon,
  // },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'number',
    },
    color: {
      control: 'color',
    },
    strokeWidth: {
      control: 'number',
    },
    absoluteStrokeWidth: {
      control: 'boolean',
    },
  },
  // parameters: {
  //   layout: 'centered',
  // },
  // args: {
  //   size: 24,
  //   color: 'currentColor',
  //   strokeWidth: 2,
  //   absoluteStrokeWidth: false,
  // },
})

export default meta

// type Story = StoryObj<typeof meta>

/**
 * The default form of the button, used for primary actions and commands.
 */
// export const Default: Story = {}

export const Github = meta.story(() => <GithubIcon />)

export const Instagram = meta.story(() => <InstagramIcon />)

export const Linkedin = meta.story(() => <LinkedinIcon />)

export const Twitter = meta.story(() => <TwitterIcon />)

export const X = meta.story(() => <XIcon />)
