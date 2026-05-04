import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '#/components/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from '#/components/combobox'

const meta: Meta<typeof Combobox> = {
  title: 'Components/Combobox',
  component: Combobox,
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Combobox>

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro'] as const

export const Default: Story = {
  render: () => (
    <Combobox items={frameworks}>
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const WithClearButton: Story = {
  name: 'With Clear Button',
  render: () => (
    <Combobox items={frameworks} defaultValue={frameworks[0]}>
      <ComboboxInput placeholder="Select a framework" showClear />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

const timezones = [
  {
    value: 'Americas',
    items: ['(GMT-5) New York', '(GMT-8) Los Angeles', '(GMT-6) Chicago', '(GMT-5) Toronto'],
  },
  {
    value: 'Europe',
    items: ['(GMT+0) London', '(GMT+1) Paris', '(GMT+1) Berlin', '(GMT+1) Rome'],
  },
  {
    value: 'Asia/Pacific',
    items: ['(GMT+9) Tokyo', '(GMT+8) Shanghai', '(GMT+8) Singapore', '(GMT+11) Sydney'],
  },
] as const

export const WithGroups: Story = {
  name: 'With Groups',
  render: () => (
    <Combobox items={timezones}>
      <ComboboxInput placeholder="Select a timezone" />
      <ComboboxContent>
        <ComboboxEmpty>No timezones found.</ComboboxEmpty>
        <ComboboxList>
          {(group) => (
            <ComboboxGroup key={group.value} items={group.items}>
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(item) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
              <ComboboxSeparator />
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

const countries = [
  { code: '', value: '', label: 'Select country' },
  { code: 'us', value: 'united-states', label: 'United States' },
  { code: 'gb', value: 'united-kingdom', label: 'United Kingdom' },
  { code: 'in', value: 'india', label: 'India' },
  { code: 'de', value: 'germany', label: 'Germany' },
  { code: 'jp', value: 'japan', label: 'Japan' },
  { code: 'au', value: 'australia', label: 'Australia' },
  { code: 'ca', value: 'canada', label: 'Canada' },
]

export const PopupTrigger: Story = {
  name: 'Popup Trigger',
  render: () => (
    <Combobox items={countries} defaultValue={countries[0]}>
      <ComboboxTrigger
        render={<Button variant="outline" className="w-55 justify-between font-normal" />}
      >
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput showTrigger={false} placeholder="Search countries..." />
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item.code} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const Multiple: Story = {
  name: 'Multiple Selection',
  render: function MultipleStory() {
    const anchor = useComboboxAnchor()
    return (
      <Combobox multiple autoHighlight items={frameworks} defaultValue={[frameworks[0]]}>
        <ComboboxChips ref={anchor} className="w-80">
          <ComboboxValue>
            {(values) => (
              <React.Fragment>
                {values.map((value: string) => (
                  <ComboboxChip key={value}>{value}</ComboboxChip>
                ))}
                <ComboboxChipsInput />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

export const Disabled: Story = {
  render: () => (
    <Combobox items={frameworks}>
      <ComboboxInput placeholder="Select a framework" disabled />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const WithDisabledItems: Story = {
  name: 'With Disabled Items',
  render: () => (
    <Combobox items={frameworks}>
      <ComboboxInput placeholder="Select a framework" />
      <ComboboxContent>
        <ComboboxEmpty>No items found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item} disabled={item === 'Nuxt.js' || item === 'Remix'}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}
// import type { Meta, StoryObj } from '@storybook/react'
// import { useState } from 'react'
// import { Check, ChevronsUpDown } from 'lucide-react'

// import { Button } from '#/components/button'
// import {
//   Combobox,
//   ComboboxInput,
//   ComboboxContent,
//   ComboboxList,
//   ComboboxItem,
//   ComboboxGroup,
//   ComboboxLabel,
//   ComboboxEmpty,
//   ComboboxSeparator,
//   ComboboxChips,
//   ComboboxChip,
//   ComboboxChipsInput,
//   useComboboxAnchor,
// } from '#/components/combobox'

// const meta = {
//   title: 'Components/Combobox',
//   component: Combobox,
//   tags: ['autodocs'],
//   argTypes: {
//     disabled: {
//       control: 'boolean',
//       description: 'Whether the combobox is disabled',
//     },
//   },
//   args: {
//     disabled: false,
//   },
// } satisfies Meta<typeof Combobox>

// export default meta
// type Story = StoryObj<typeof meta>

// const languages = [
//   { value: 'javascript', label: 'JavaScript' },
//   { value: 'typescript', label: 'TypeScript' },
//   { value: 'python', label: 'Python' },
//   { value: 'java', label: 'Java' },
//   { value: 'csharp', label: 'C#' },
//   { value: 'go', label: 'Go' },
//   { value: 'rust', label: 'Rust' },
//   { value: 'swift', label: 'Swift' },
// ]

// /**
//  * A basic combobox for selecting a single option.
//  */
// export const Default: Story = {
//   render: (args) => {
//     const [value, setValue] = useState<string>('')
//     const handleValueChange = (val: unknown) => setValue(val as string)
//     return (
//       <Combobox {...args} value={value} onValueChange={handleValueChange}>
//         <ComboboxInput placeholder="Select language..." />
//         <ComboboxContent>
//           <ComboboxList>
//             {languages.map((language) => (
//               <ComboboxItem key={language.value} value={language.value}>
//                 {language.label}
//               </ComboboxItem>
//             ))}
//           </ComboboxList>
//         </ComboboxContent>
//       </Combobox>
//     )
//   },
// }

// /**
//  * Combobox with option groups.
//  */
// export const WithGroups: Story = {
//   render: (args) => {
//     const [value, setValue] = useState<string>('')
//     const handleValueChange = (val: unknown) => setValue(val as string)
//     return (
//       <Combobox {...args} value={value} onValueChange={handleValueChange}>
//         <ComboboxInput placeholder="Select framework..." />
//         <ComboboxContent>
//           <ComboboxList>
//             <ComboboxGroup>
//               <ComboboxLabel>Frontend</ComboboxLabel>
//               <ComboboxItem value="react">React</ComboboxItem>
//               <ComboboxItem value="vue">Vue</ComboboxItem>
//               <ComboboxItem value="angular">Angular</ComboboxItem>
//               <ComboboxItem value="svelte">Svelte</ComboboxItem>
//             </ComboboxGroup>
//             <ComboboxSeparator />
//             <ComboboxGroup>
//               <ComboboxLabel>Backend</ComboboxLabel>
//               <ComboboxItem value="express">Express</ComboboxItem>
//               <ComboboxItem value="fastify">Fastify</ComboboxItem>
//               <ComboboxItem value="nestjs">NestJS</ComboboxItem>
//               <ComboboxItem value="django">Django</ComboboxItem>
//             </ComboboxGroup>
//           </ComboboxList>
//         </ComboboxContent>
//       </Combobox>
//     )
//   },
// }

// /**
//  * Combobox with search/filter functionality and empty state.
//  */
// export const WithSearch: Story = {
//   render: (args) => {
//     const [value, setValue] = useState<string>('')
//     const [search, setSearch] = useState('')
//     const handleValueChange = (val: unknown) => setValue(val as string)

//     const filteredLanguages = languages.filter((lang) =>
//       lang.label.toLowerCase().includes(search.toLowerCase()),
//     )

//     return (
//       <Combobox {...args} value={value} onValueChange={handleValueChange}>
//         <ComboboxInput
//           placeholder="Search languages..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           showClear
//         />
//         <ComboboxContent>
//           <ComboboxList>
//             {filteredLanguages.length > 0 ? (
//               filteredLanguages.map((language) => (
//                 <ComboboxItem key={language.value} value={language.value}>
//                   {language.label}
//                 </ComboboxItem>
//               ))
//             ) : (
//               <ComboboxEmpty>No language found.</ComboboxEmpty>
//             )}
//           </ComboboxList>
//         </ComboboxContent>
//       </Combobox>
//     )
//   },
// }

// /**
//  * Combobox with multiple selection using chips.
//  */
// export const MultiSelect: Story = {
//   render: (args) => {
//     const [values, setValues] = useState<string[]>(['javascript', 'typescript'])
//     const anchorRef = useComboboxAnchor()
//     const handleValueChange = (val: unknown) => setValues(val as string[])

//     return (
//       <Combobox {...args} value={values} onValueChange={handleValueChange}>
//         <ComboboxChips ref={anchorRef}>
//           {values.map((value) => {
//             const language = languages.find((l) => l.value === value)
//             return <ComboboxChip key={value}>{language?.label}</ComboboxChip>
//           })}
//           <ComboboxChipsInput placeholder="Add languages..." />
//         </ComboboxChips>
//         <ComboboxContent anchor={anchorRef.current}>
//           <ComboboxList>
//             {languages.map((language) => (
//               <ComboboxItem key={language.value} value={language.value}>
//                 {language.label}
//               </ComboboxItem>
//             ))}
//           </ComboboxList>
//         </ComboboxContent>
//       </Combobox>
//     )
//   },
// }

// /**
//  * Disabled combobox state.
//  */
// export const Disabled: Story = {
//   args: {
//     disabled: true,
//   },
//   render: (args) => (
//     <Combobox {...args}>
//       <ComboboxInput placeholder="Disabled combobox..." />
//       <ComboboxContent>
//         <ComboboxList>
//           {languages.map((language) => (
//             <ComboboxItem key={language.value} value={language.value}>
//               {language.label}
//             </ComboboxItem>
//           ))}
//         </ComboboxList>
//       </ComboboxContent>
//     </Combobox>
//   ),
// }

// /**
//  * Combobox used with a button trigger.
//  */
// export const WithButtonTrigger: Story = {
//   render: (args) => {
//     const [value, setValue] = useState<string>('')
//     const selectedLabel = languages.find((l) => l.value === value)?.label
//     const handleValueChange = (val: unknown) => setValue(val as string)

//     return (
//       <Combobox {...args} value={value} onValueChange={handleValueChange}>
//         <Button variant="outline" className="w-[200px] justify-between">
//           {selectedLabel || 'Select language...'}
//           <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
//         </Button>
//         <ComboboxContent>
//           <ComboboxList>
//             {languages.map((language) => (
//               <ComboboxItem key={language.value} value={language.value}>
//                 <Check
//                   className={`mr-2 h-4 w-4 ${
//                     value === language.value ? 'opacity-100' : 'opacity-0'
//                   }`}
//                 />
//                 {language.label}
//               </ComboboxItem>
//             ))}
//           </ComboboxList>
//         </ComboboxContent>
//       </Combobox>
//     )
//   },
// }
