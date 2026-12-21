import React from 'react';

type ProductVisualType = 'report' | 'scorecard' | 'matrix' | 'heatmap' | 'memo';

/**
 * Clean executive schematic preview cards for the 5 RISE Decision Products
 * rendered on the Insights page.
 */
export const DecisionProductMockup: React.FC<{ type: ProductVisualType }> = ({ type }) => {
  if (type === 'report') {
    return (
      <div className="flex h-36 flex-col justify-between rounded-xl border border-[#1F3B68] bg-[#0B1D3A] p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-10 rounded-full bg-[#CFA962]" />
          <span className="font-mono text-[9.5px] text-white/55">GIS · AC</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {[3, 4, 2, 4, 3, 2, 3, 4, 2, 1].map((h, i) => (
            <div key={i} className="flex h-12 items-end rounded-sm bg-white/5 p-0.5">
              <div
                className={`w-full rounded-sm ${h >= 3 ? 'bg-[#CFA962]' : 'bg-[#4E74A8]'}`}
                style={{ height: `${h * 24}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1/2 rounded-full bg-white/20" />
          <span className="h-1.5 w-1/4 rounded-full bg-[#CFA962]/50" />
        </div>
      </div>
    );
  }

  if (type === 'scorecard') {
    return (
      <div className="flex h-36 flex-col justify-between rounded-xl border border-[#DFD0B2] bg-[#F7F6F3] p-4">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#0B1D3A]">
          <span>Audit Index</span>
          <span className="text-[#B8924A]">A−</span>
        </div>
        <div className="space-y-2.5">
          {[
            { l: 'Accessibility', w: '82%' },
            { l: 'Scheme Delivery', w: '74%' },
            { l: 'Presence', w: '88%' },
          ].map((row) => (
            <div key={row.l}>
              <div className="flex justify-between text-[9.5px] font-medium text-[#3C434F]">
                <span>{row.l}</span>
                <span>{row.w}</span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E5EC]">
                <div className="h-full rounded-full bg-[#0B1D3A]" style={{ width: row.w }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'matrix') {
    return (
      <div className="relative flex h-36 items-center justify-center rounded-xl border border-[#E2E5EC] bg-white p-4">
        <div className="relative h-full w-full rounded border border-[#E2E5EC] bg-[#F7F6F3]/60">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#CBD2DE]" />
          <div className="absolute top-1/2 left-0 right-0 h-px bg-[#CBD2DE]" />
          <span className="absolute left-[68%] top-[24%] h-4 w-4 rounded-full bg-[#B8924A] ring-4 ring-[#B8924A]/25" />
          <span className="absolute left-[34%] top-[62%] h-3 w-3 rounded-full bg-[#0B1D3A]/60" />
          <span className="absolute left-[56%] top-[68%] h-2.5 w-2.5 rounded-full bg-[#5F84B8]" />
          <span className="absolute left-[22%] top-[30%] h-2.5 w-2.5 rounded-full bg-[#9AA4B5]" />
          <span className="absolute right-2 top-1.5 font-mono text-[8.5px] font-bold uppercase text-[#B8924A]">
            Target Zone
          </span>
        </div>
      </div>
    );
  }

  if (type === 'heatmap') {
    const cells = [2, 3, 1, 4, 2, 1, 3, 4, 3, 2, 2, 4, 1, 3, 2, 1, 2, 3, 4, 1];
    const color = (v: number) =>
      v === 4 ? 'bg-[#0B1D3A]' : v === 3 ? 'bg-[#B8924A]' : v === 2 ? 'bg-[#DFD0B2]' : 'bg-[#ECEEF3]';
    return (
      <div className="flex h-36 flex-col justify-between rounded-xl border border-[#E2E5EC] bg-white p-4">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#0B1D3A]">
          <span>Grievance Intensity</span>
          <span className="font-mono text-[9px] text-[#5D6675]">Weekly</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {cells.map((c, idx) => (
            <div key={idx} className={`h-5 rounded-[3px] ${color(c)}`} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-36 flex-col justify-between rounded-xl border border-[#DFD0B2] bg-[#FAF7F0] p-4">
      <div className="flex items-center justify-between border-b border-[#DFD0B2] pb-2">
        <span className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#0B1D3A]">
          Executive Action Memo
        </span>
        <span className="h-2 w-2 rounded-full bg-[#B8924A]" />
      </div>
      <div className="space-y-2">
        <div className="h-2 w-5/6 rounded-full bg-[#0B1D3A]/85" />
        <div className="h-1.5 w-full rounded-full bg-[#5D6675]/30" />
        <div className="h-1.5 w-4/5 rounded-full bg-[#5D6675]/30" />
        <div className="h-1.5 w-3/4 rounded-full bg-[#5D6675]/30" />
      </div>
      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-[9px] text-[#B8924A]">CONFIDENTIAL BRIEF</span>
        <span className="h-1.5 w-12 rounded-full bg-[#B8924A]/60" />
      </div>
    </div>
  );
};
