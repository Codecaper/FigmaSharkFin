import { AnimatedLogo } from "./AnimatedLogo";

export function SizeGuide() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <AnimatedLogo size="md" />
            <h2 className="text-3xl font-bold">Coming Soon</h2>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Advanced sizing and configuration options are being refined for the ultimate ATROYOUNCE experience.
          </p>
        </div>
      </div>
    </section>
  );
}