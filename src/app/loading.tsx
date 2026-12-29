export default function Loading() {
  return (
    <div className="min-h-screen bg-obsidian pt-32 pb-20 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Hero skeleton */}
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="skeleton-gold h-7 w-52 rounded-full" />
            <div className="space-y-3">
              <div className="skeleton-gold h-12 w-full rounded-2xl" />
              <div className="skeleton-gold h-12 w-4/5 rounded-2xl" />
            </div>
            <div className="space-y-2 max-w-lg">
              <div className="skeleton-gold h-4 w-full rounded-full" />
              <div className="skeleton-gold h-4 w-5/6 rounded-full" />
            </div>
            <div className="flex gap-4 pt-2">
              <div className="skeleton-gold h-12 w-44 rounded-full" />
              <div className="skeleton-gold h-12 w-40 rounded-full" />
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="skeleton-gold aspect-[3/4] w-full max-w-[440px] rounded-[28px] border border-gold/15" />
          </div>
        </div>

        {/* Lookbook skeleton cards */}
        <div className="space-y-6">
          <div className="skeleton-gold h-9 w-64 rounded-2xl" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="rounded-3xl overflow-hidden border border-gold/12 bg-surface p-3 space-y-3"
              >
                <div className="skeleton-gold aspect-[3/4] w-full rounded-2xl" />
                <div className="skeleton-gold h-5 w-3/4 rounded-full" />
                <div className="skeleton-gold h-3.5 w-1/2 rounded-full" />
                <div className="skeleton-gold h-9 w-full rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
