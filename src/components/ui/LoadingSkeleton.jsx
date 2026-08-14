// ========================================
// WeatherPulse — Loading Skeleton
// ========================================

export function HeroSkeleton() {
  return (
    <div className="glass-card-static p-6 sm:p-8 animate-fade-in">
      <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
        <div className="flex-1 w-full text-center lg:text-left">
          <div className="skeleton h-12 w-32 mb-4 mx-auto lg:mx-0" />
          <div className="skeleton h-7 w-48 mb-3 mx-auto lg:mx-0" />
          <div className="skeleton h-5 w-36 mb-2 mx-auto lg:mx-0" />
          <div className="skeleton h-4 w-28 mx-auto lg:mx-0" />
        </div>
        <div className="skeleton w-28 h-28 rounded-full flex-shrink-0" />
        <div className="flex-1 w-full">
          <div className="grid grid-cols-2 gap-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton h-20 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HourlySkeleton() {
  return (
    <div className="glass-card-static p-5">
      <div className="skeleton h-6 w-40 mb-4" />
      <div className="flex gap-3 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="skeleton h-28 w-20 rounded-xl flex-shrink-0" />
        ))}
      </div>
    </div>
  );
}

export function DailySkeleton() {
  return (
    <div className="glass-card-static p-5">
      <div className="skeleton h-6 w-36 mb-4" />
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton h-14 rounded-xl" />
        ))}
      </div>
    </div>
  );
}

export function MetricsSkeleton() {
  return (
    <div className="metrics-grid">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="skeleton h-24 rounded-xl" />
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="glass-card-static p-5">
      <div className="skeleton h-6 w-44 mb-4" />
      <div className="skeleton h-48 rounded-xl" />
    </div>
  );
}

export default function LoadingSkeleton() {
  return (
    <div className="space-y-5 stagger-children">
      <HeroSkeleton />
      <HourlySkeleton />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DailySkeleton />
        <ChartSkeleton />
      </div>
      <MetricsSkeleton />
    </div>
  );
}
