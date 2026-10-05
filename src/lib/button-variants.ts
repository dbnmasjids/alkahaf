import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        
        gold: "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-elegant",

        // Elegant themed variants
        insights: "bg-insights-primary text-white hover:bg-insights-primary/90 shadow-elegant hover:shadow-hover",
        audio: "bg-audio-primary text-white hover:bg-audio-primary/90 shadow-elegant hover:shadow-hover",
        welfare: "bg-welfare-primary text-white hover:bg-welfare-primary/90 shadow-elegant hover:shadow-hover",
        
        // Light variants for cards
        "insights-light": "bg-insights-light text-insights-primary border border-insights-accent hover:bg-insights-accent",
        "audio-light": "bg-audio-light text-audio-primary border border-audio-accent hover:bg-audio-accent",
        "welfare-light": "bg-welfare-light text-welfare-primary border border-welfare-accent hover:bg-welfare-accent",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
