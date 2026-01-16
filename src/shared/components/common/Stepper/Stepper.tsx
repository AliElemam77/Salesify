interface Step {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  maxStep?: number;
  onStepClick?: (step: number) => void;
}

export default function Stepper({ steps, currentStep, maxStep = 999, onStepClick }: StepperProps) {
  return (
    <ol className={`flex flex-nowrap overflow-hidden rounded-lg border border-border-light text-sm`}>
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;
        const isReachable = index <= maxStep;

        return (
          <li
            key={step.title}
            onClick={() => isReachable && onStepClick?.(index)}
            className={`relative shrink-0 grow flex items-center justify-center gap-3 p-4 transition
              ${isReachable ? 'cursor-pointer hover:bg-primary/5' : 'cursor-not-allowed opacity-50'}
              ${isActive
                ? "bg-primary/10 text-primary"
                : isCompleted
                  ? "bg-surface text-text-main"
                  : "bg-surface text-text-muted"
              }
            `}
          >
            {index !== 0 && index !== steps.length - 1 && (
              <span className="absolute left-0 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-border-light bg-surface sm:block" />
            )}

            <div className="shrink-0">{step.icon}</div>

            <p className="leading-none">
              <strong className="block font-medium">{step.title}</strong>
              <small className="mt-1 block">{step.description}</small>
            </p>
          </li>
        );
      })}
    </ol>
  );
}
