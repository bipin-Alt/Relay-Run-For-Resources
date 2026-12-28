import { Skeleton } from "@/components/ui/skeleton";

interface FormFallbackProps {
  /** Number of labeled input rows to render in the skeleton. */
  fields?: number;
  /** Whether to include the two-column OAuth buttons and divider. */
  showSocial?: boolean;
  /** Whether to include the footer toggle link placeholder. */
  showFooter?: boolean;
  /** Accessible status label announced by assistive technologies. */
  label?: string;
}

/**
 * Reusable loading skeleton for public auth and standalone forms.
 */
export default function FormFallback({
  fields = 2,
  showSocial = true,
  showFooter = true,
  label = "Loading form",
}: FormFallbackProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="min-h-[calc(100vh-5rem)] flex items-center justify-center px-4 py-12 bg-zinc-950 text-zinc-100"
    >
      <div className="w-full max-w-md space-y-8 bg-zinc-900/60 border border-zinc-800/80 p-8 rounded-2xl shadow-xl shadow-black/40 backdrop-blur-md">
        {/* Header / Branding */}
        <div className="flex flex-col items-center space-y-2">
          <Skeleton className="w-12 h-12 rounded-xl bg-zinc-800/80 mb-2" />
          <Skeleton className="h-7 w-52 bg-zinc-800/80" />
          <Skeleton className="h-4 w-64 bg-zinc-800/70" />
        </div>

        {/* Optional Social Buttons & Divider */}
        {showSocial && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-10.5 w-full rounded-xl bg-zinc-800/80" />
              <Skeleton className="h-10.5 w-full rounded-xl bg-zinc-800/80" />
            </div>
            <div className="relative flex items-center justify-center py-1">
              <div className="border-t border-zinc-800 w-full" />
              <Skeleton className="h-3 w-36 bg-zinc-800/80 absolute" />
            </div>
          </>
        )}

        {/* Form Fields */}
        <div className="space-y-4">
          {Array.from({ length: fields }).map((_, index) => (
            <div key={index} className="space-y-1.5">
              <Skeleton className="h-3.5 w-24 bg-zinc-800/80" />
              <Skeleton className="h-10.5 w-full rounded-xl bg-zinc-800/80" />
            </div>
          ))}

          {/* Submit Button */}
          <Skeleton className="h-11 w-full rounded-xl bg-zinc-800/90 mt-2" />
        </div>

        {/* Optional Footer Link */}
        {showFooter && (
          <div className="flex justify-center">
            <Skeleton className="h-3.5 w-48 bg-zinc-800/70" />
          </div>
        )}
      </div>
    </div>
  );
}
