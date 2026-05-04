/**
 * ONBOARDING — Onboarding wizard, guided tour, checklists, progress tracking
 *
 * @domain saas
 * @element onboarding
 *
 * API (5 sub-components):
 *   OnboardingWizard       'use client' — root container with context provider
 *   OnboardingStep         'use client' — individual step content (title, description, form fields, actions)
 *   OnboardingChecklist    'use client' — checklist of tasks with completion state
 *   OnboardingTour         'use client' — guided tooltip tour with highlight overlay (step-by-step)
 *   OnboardingProgress     'use client' — overall progress bar + step indicator
 *
 * Types exported:
 *   OnboardingStepProps    extends React.ComponentProps<'div'>
 *
 *   OnboardingTask { id, label, description?, completed: boolean, required: boolean }
 *   OnboardingStepData { id, title, description?, tasks: OnboardingTask[] }
 *
 * Context: OnboardingContext { steps, currentStep, completedSteps, goToStep, nextStep, prevStep }
 *   - Provided by OnboardingWizard
 *   - useOnboarding() guard hook throws if used outside OnboardingWizard
 *
 * CVA: none (uses stepper component for step indicators)
 *
 * Dependencies:
 *   #/components/stepper, #/components/button, #/components/card, #/components/progress,
 *   #/components/checkbox, #/components/tooltip
 *   lucide-react (Check, ChevronRight, ChevronLeft, PartyPopper, ArrowRight)
 *
 * data-slot:
 *   onboarding-wizard, onboarding-step, onboarding-checklist,
 *   onboarding-tour, onboarding-progress
 *
 * Notes:
 *   - OnboardingWizard wraps Stepper (horizontal) + OnboardingStep content area + navigation buttons
 *   - OnboardingChecklist renders task list with checkboxes (checked = completed)
 *   - OnboardingTour uses Tooltip for guided popovers positioned at target elements
 *   - OnboardingProgress uses Progress bar + "Step X of Y" text
 *   - Completion state shows PartyPopper icon + "You're all set!" message
 *   - Wizard navigation: previous step data preserved, next step requires current step completion
 */

'use client'

import { Button } from '#/components/button'
import { Card } from '#/components/card'
import { Checkbox } from '#/components/checkbox'
import { Progress } from '#/components/progress'
import {
  Stepper,
  StepperConnector,
  StepperIndicator,
  StepperItem,
  StepperLabel,
} from '#/components/stepper'
import { cn } from '#/lib/utils'
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, PartyPopperIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { createContext, memo, useCallback, useContext, useMemo, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface OnboardingTask {
  id: string
  label: string
  description?: string
  completed: boolean
  required: boolean
}

export interface OnboardingStepData {
  id: string
  title: string
  description?: string
  tasks: OnboardingTask[]
}

export type OnboardingStepProps = ComponentProps<'div'>

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface OnboardingContextValue {
  steps: OnboardingStepData[]
  currentStep: number
  completedSteps: Set<number>
  goToStep: (step: number) => void
  nextStep: () => void
  prevStep: () => void
  isStepComplete: (stepIndex: number) => boolean
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export const useOnboarding = () => {
  const ctx = useContext(OnboardingContext)
  if (!ctx) {
    throw new Error('Onboarding components must be used within OnboardingWizard')
  }
  return ctx
}

// ---------------------------------------------------------------------------
// OnboardingWizard — root container + provider
// ---------------------------------------------------------------------------

export type OnboardingWizardProps = ComponentProps<'div'> & {
  steps: OnboardingStepData[]
  defaultStep?: number
}

export const OnboardingWizard = memo(
  ({ className, steps, defaultStep = 0, children, ...props }: OnboardingWizardProps) => {
    const [currentStep, setCurrentStep] = useState(defaultStep)
    const [completedSteps, setCompletedSteps] = useState<Set<number>>(() => new Set())

    const isStepComplete = useCallback(
      (stepIndex: number) => {
        const step = steps[stepIndex]
        if (!step) return false
        return step.tasks.filter((t) => t.required).every((t) => t.completed)
      },
      [steps],
    )

    const goToStep = useCallback(
      (step: number) => {
        if (step >= 0 && step < steps.length) {
          setCurrentStep(step)
        }
      },
      [steps.length],
    )

    const nextStep = useCallback(() => {
      setCurrentStep((prev) => {
        const next = prev + 1
        if (next < steps.length) {
          setCompletedSteps((cs) => {
            const updated = new Set(cs)
            updated.add(prev)
            return updated
          })
          return next
        }
        return prev
      })
    }, [steps.length])

    const prevStep = useCallback(() => {
      setCurrentStep((prev) => Math.max(0, prev - 1))
    }, [])

    const contextValue = useMemo<OnboardingContextValue>(
      () => ({
        steps,
        currentStep,
        completedSteps,
        goToStep,
        nextStep,
        prevStep,
        isStepComplete,
      }),
      [steps, currentStep, completedSteps, goToStep, nextStep, prevStep, isStepComplete],
    )

    const allStepsComplete = steps.every((step) => step.tasks.every((t) => t.completed))

    return (
      <OnboardingContext.Provider value={contextValue}>
        <div
          data-slot="onboarding-wizard"
          className={cn('flex flex-col gap-8', className)}
          {...props}
        >
          {allStepsComplete ? (
            <div
              data-slot="onboarding-completion"
              className="flex flex-col items-center justify-center gap-4 py-12 text-center"
            >
              <PartyPopperIcon className="size-12 text-primary" />
              <h2 className="text-2xl font-semibold tracking-tight">You&rsquo;re all set!</h2>
              <p className="text-muted-foreground">
                You&rsquo;ve completed all the setup steps. Start using the platform now.
              </p>
            </div>
          ) : (
            <>
              <Stepper activeStep={currentStep} orientation="horizontal" className="w-full">
                {steps.map((step, i) => (
                  <StepperItem key={step.id} index={i}>
                    <StepperIndicator>{i + 1}</StepperIndicator>
                    <StepperLabel>{step.title}</StepperLabel>
                    {i < steps.length - 1 && <StepperConnector />}
                  </StepperItem>
                ))}
              </Stepper>

              <Card>
                <div className="text-center">
                  <h3 className="text-lg font-semibold">{steps[currentStep]?.title}</h3>
                  {steps[currentStep]?.description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {steps[currentStep].description}
                    </p>
                  )}
                </div>

                <OnboardingChecklist tasks={steps[currentStep]?.tasks ?? []} />

                {children}
              </Card>

              <div data-slot="onboarding-navigation" className="flex items-center justify-between">
                <Button variant="outline" size="sm" onClick={prevStep} disabled={currentStep === 0}>
                  <ChevronLeftIcon className="size-4" />
                  Previous
                </Button>

                <OnboardingProgress />

                {currentStep < steps.length - 1 ? (
                  <Button size="sm" onClick={nextStep} disabled={!isStepComplete(currentStep)}>
                    Next
                    <ChevronRightIcon className="size-4" />
                  </Button>
                ) : (
                  <Button size="sm" onClick={nextStep} disabled={!isStepComplete(currentStep)}>
                    Finish
                    <CheckIcon className="size-4" />
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </OnboardingContext.Provider>
    )
  },
)

OnboardingWizard.displayName = 'OnboardingWizard'

// ---------------------------------------------------------------------------
// OnboardingStep
// ---------------------------------------------------------------------------

export type OnboardingStepComponentProps = OnboardingStepProps & {
  title: string
  description?: string
  tasks: OnboardingTask[]
  children?: ReactNode
}

export const OnboardingStep = ({
  className,
  title,
  description,
  tasks,
  children,
  ...props
}: OnboardingStepComponentProps) => (
  <div data-slot="onboarding-step" className={cn('flex flex-col gap-6', className)} {...props}>
    <div className="text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
    </div>

    <OnboardingChecklist tasks={tasks} />

    {children}
  </div>
)

// ---------------------------------------------------------------------------
// OnboardingChecklist
// ---------------------------------------------------------------------------

export type OnboardingChecklistProps = ComponentProps<'div'> & {
  tasks: OnboardingTask[]
}

export const OnboardingChecklist = ({ className, tasks, ...props }: OnboardingChecklistProps) => (
  <div data-slot="onboarding-checklist" className={cn('flex flex-col gap-3', className)} {...props}>
    {tasks.map((task) => (
      <label
        key={task.id}
        className={cn(
          'flex items-start gap-3 rounded-lg border p-3 transition-colors',
          task.completed && 'border-primary/30 bg-primary/5',
        )}
      >
        <Checkbox checked={task.completed} disabled className="mt-0.5" />
        <div className="flex flex-col gap-0.5">
          <span
            className={cn(
              'text-sm font-medium',
              task.completed && 'text-muted-foreground line-through',
            )}
          >
            {task.label}
            {task.required && (
              <span className="ml-1 text-xs text-muted-foreground">(required)</span>
            )}
          </span>
          {task.description && (
            <span className="text-xs text-muted-foreground">{task.description}</span>
          )}
        </div>
        {task.completed && <CheckIcon className="ml-auto size-4 shrink-0 text-primary" />}
      </label>
    ))}
  </div>
)

// ---------------------------------------------------------------------------
// OnboardingTour
// ---------------------------------------------------------------------------

export interface TourStep {
  title: string
  description: string
}

export type OnboardingTourProps = ComponentProps<'div'> & {
  steps: TourStep[]
}

export const OnboardingTour = ({ className, steps, ...props }: OnboardingTourProps) => {
  const [activeIndex, setActiveIndex] = useState(0)

  const current = steps[activeIndex]
  if (!current) return null

  const handleNext = () => {
    if (activeIndex < steps.length - 1) {
      setActiveIndex((i) => i + 1)
    }
  }

  const handlePrev = () => {
    if (activeIndex > 0) {
      setActiveIndex((i) => i - 1)
    }
  }

  return (
    <div
      data-slot="onboarding-tour"
      className={cn('flex flex-col items-center gap-6', className)}
      {...props}
    >
      <div className="flex items-center gap-1">
        {steps.map((_, i) => (
          <div
            key={i}
            className={cn(
              'size-2 rounded-full transition-colors',
              i === activeIndex ? 'bg-primary' : 'bg-muted-foreground/25',
            )}
          />
        ))}
      </div>

      <Card className="w-full max-w-sm text-center">
        <h4 className="font-semibold">{current.title}</h4>
        <p className="mt-2 text-sm text-muted-foreground">{current.description}</p>
      </Card>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handlePrev} disabled={activeIndex === 0}>
          <ChevronLeftIcon className="size-4" />
          Back
        </Button>
        <span className="text-xs text-muted-foreground">
          {activeIndex + 1} of {steps.length}
        </span>
        {activeIndex < steps.length - 1 ? (
          <Button size="sm" onClick={handleNext}>
            Next
            <ChevronRightIcon className="size-4" />
          </Button>
        ) : (
          <Button size="sm" onClick={() => {}}>
            Got it
            <CheckIcon className="size-4" />
          </Button>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// OnboardingProgress
// ---------------------------------------------------------------------------

export type OnboardingProgressProps = ComponentProps<'div'>

export const OnboardingProgress = ({ className, ...props }: OnboardingProgressProps) => {
  const { steps, currentStep, completedSteps } = useOnboarding()

  const totalSteps = steps.length
  const completedCount = completedSteps.size
  const percent = totalSteps > 0 ? (completedCount / totalSteps) * 100 : 0

  return (
    <div
      data-slot="onboarding-progress"
      className={cn('flex flex-col items-center gap-1.5', className)}
      {...props}
    >
      <span className="text-xs text-muted-foreground">
        Step {currentStep + 1} of {totalSteps}
      </span>
      <Progress value={percent} className="w-32" />
    </div>
  )
}
