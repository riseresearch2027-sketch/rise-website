import React from 'react';
import { RiseLogo } from './RiseLogo';

/**
 * Razor-sharp 4-booklet angled 3D report stack matching the reference mockup's
 * "Research & publications" dark banner visual.
 */
export const ResearchReportStack: React.FC = () => {
  return (
    <div
      className="group relative mx-auto h-[182px] w-[268px] shrink-0 select-none sm:h-[196px] sm:w-[290px]"
      aria-hidden="true"
    >
      {/* 1. Far-left tilted pale grey report */}
      <div
        className="report-book-shadow absolute left-[4px] top-[34px] h-[165px] w-[112px] origin-bottom overflow-hidden rounded-[3px] bg-gradient-to-br from-[#F2EEE8] to-[#DED8CF] transition-transform duration-300 group-hover:-rotate-[15deg] group-hover:-translate-x-2"
        style={{ transform: 'rotate(-10deg)' }}
      >
        <div className="absolute inset-y-0 left-0 w-[6px] bg-black/10" />
        <div className="p-3 pt-4 text-[18px] font-extrabold tracking-tight text-[#1A1816]/85">
          R
        </div>
        <div className="absolute bottom-0 left-0 h-16 w-16 -translate-x-3 translate-y-4 rotate-12 bg-[#DFBA83]/50" />
      </div>

      {/* 2. Burnt orange hardcover report */}
      <div
        className="report-book-shadow absolute left-[36px] top-[18px] h-[178px] w-[124px] origin-bottom overflow-hidden rounded-[3px] bg-gradient-to-br from-[#E46B15] via-[#CE590D] to-[#AE4506] transition-transform duration-300 group-hover:-rotate-[6deg] group-hover:-translate-x-1"
        style={{ transform: 'rotate(-2deg)' }}
      >
        {/* Spine crease */}
        <div className="absolute inset-y-0 left-[6px] w-[2px] bg-black/20" />
        <div className="absolute inset-y-0 left-0 w-[6px] bg-white/10" />
        {/* Soft pale top-right corner accent matching mockup */}
        <div className="absolute -right-5 -top-6 h-16 w-16 rotate-12 rounded-full bg-[#FBF4EB]" />
      </div>

      {/* 3. Soft cream report peeking behind front booklet */}
      <div
        className="report-book-shadow absolute left-[76px] top-[14px] h-[182px] w-[128px] origin-bottom overflow-hidden rounded-[3px] bg-gradient-to-br from-[#FAF6F0] to-[#EAE3D8] transition-transform duration-300 group-hover:rotate-[3deg]"
        style={{ transform: 'rotate(2deg)' }}
      >
        <div className="absolute inset-y-0 left-[6px] w-[2px] bg-black/10" />
        <div className="absolute right-4 top-8 h-8 w-8 rotate-12 border-2 border-[#E87A2A]/25" />
      </div>

      {/* 4. Hero front white report cover: "RISE Research Report" */}
      <div
        className="report-book-shadow absolute left-[106px] top-[10px] h-[192px] w-[148px] origin-bottom overflow-hidden rounded-[3px] bg-gradient-to-br from-[#FFFFFF] via-[#FAF7F3] to-[#EFE9DF] transition-transform duration-300 group-hover:rotate-[10deg] group-hover:translate-x-1"
        style={{ transform: 'rotate(7deg)' }}
      >
        {/* Binding groove shadow */}
        <div className="absolute inset-y-0 left-0 w-[8px] bg-gradient-to-r from-[#D5CEC3]/75 via-[#EAE4DA]/35 to-transparent" />
        <div className="absolute inset-y-0 left-[8px] w-[1px] bg-black/8" />

        {/* Subtle warm amber wash on bottom */}
        <div className="pointer-events-none absolute -bottom-10 -right-8 h-32 w-36 rounded-tl-[80px] bg-gradient-to-tr from-[#F7C68E]/60 via-[#FBE2BD]/35 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-14 w-full bg-gradient-to-t from-[#E5B887]/25 to-transparent" />

        {/* Mini RISE logo at top-left */}
        <div className="relative pl-4 pt-3.5">
          <RiseLogo size="sm" showTagline className="origin-top-left scale-[0.58]" />
        </div>

        {/* Cover title */}
        <div className="relative mt-2.5 pl-4 text-[17.5px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#111111]">
          <div>RISE</div>
          <div>Research</div>
          <div>Report</div>
        </div>

        {/* Signature two sharp corner-touching squares matching official logo */}
        <div className="pointer-events-none absolute bottom-[26px] right-[0px] h-[34px] w-[34px] rotate-[-6deg] border-[5px] border-[#F78F20]" />
        <div className="pointer-events-none absolute bottom-[-4px] right-[32px] h-[34px] w-[34px] rotate-[-6deg] border-[5px] border-[#EE3A21]" />
      </div>
    </div>
  );
};
