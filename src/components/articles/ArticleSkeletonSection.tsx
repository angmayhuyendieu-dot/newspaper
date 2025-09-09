export function SectionSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="w-full h-[280px] bg-gray-200 animate-pulse"></div>
      <div className="w-full h-[280px] bg-gray-200 animate-pulse"></div>
    </div>
  );
}
