import * as ToastPrimitive from "@radix-ui/react-toast";
import { cva } from "class-variance-authority";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-xl border p-5 pr-8 shadow-lg backdrop-blur-md transition-all duration-300 data-[state=open]:animate-fade-in data-[state=closed]:opacity-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=cancel]:translate-x-0 data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none",
  {
    variants: {
      variant: {
        default:
          "border-border/60 bg-card/80 text-foreground shadow-primary/10",
        destructive:
          "border-red-500/40 bg-red-500/15 text-red-600 dark:text-red-300 shadow-red-500/10",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export const Toaster = () => {
  const { toasts } = useToast();

  return (
    <ToastPrimitive.Provider duration={5000}>
      {toasts.map(({ id, title, description, action, variant, ...props }) => (
        <ToastPrimitive.Root
          key={id}
          className={cn(toastVariants({ variant }))}
          {...props}
        >
          <div className="grid gap-1 text-left">
            {title && (
              <ToastPrimitive.Title className="text-sm font-semibold">
                {title}
              </ToastPrimitive.Title>
            )}
            {description && (
              <ToastPrimitive.Description className="text-sm opacity-90">
                {description}
              </ToastPrimitive.Description>
            )}
          </div>
          {action}
          <ToastPrimitive.Close
            className="absolute right-2.5 top-2.5 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus:outline-hidden focus:ring-2 focus:ring-primary"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
      ))}
      <ToastPrimitive.Viewport className="fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col gap-2 p-4 sm:max-w-[420px]" />
    </ToastPrimitive.Provider>
  );
};
