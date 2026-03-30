import svgPaths from "./svg-fopa34tyne";
import imgAb6AXuDkiErbnrz0Iayj6RxtoxT2CzYsp7Mktr0ZikTYjUaDzDzfXRy85ZalLwicAyf6MZlRcIs2Rahi7E3LdsWZn1ZwkS7Hn3SHfWpWou5VJilby3U3PqsRfyfxZRnJjgWcOi3MaJ6UTvYKdMsagqfmJ38SvAvEgnZe2PAVcq0LUbFn0P82HorPsBnBnkVehSxCqOjlHCiLqro1GdT27EqxdFgjDWwCQjPktFuSaD2SHTwxjnnpcntePSj6W51Qy2OEpEwhAk from "figma:asset/f2598530aace1d7c04ab9411ca84c0841859b493.png";

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[24px] tracking-[-0.6px] w-[107.44px]">
        <p className="leading-[32px]">VidSigma</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[6px] relative shrink-0" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#a855f7] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] tracking-[0.35px] w-[42.28px]">
        <p className="leading-[20px]">Home</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#64748b] text-[14px] tracking-[0.35px] w-[43.36px]">
        <p className="leading-[20px]">About</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="Container">
      <Link />
      <Link1 />
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p7281a80} fill="var(--fill-0, #9333EA)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative" data-name="Button">
      <Container4 />
    </div>
  );
}

function ButtonCssTransform() {
  return (
    <div className="content-stretch flex flex-col h-[40px] items-start justify-center py-px relative shrink-0" data-name="Button:css-transform">
      <div className="flex items-center justify-center relative shrink-0 size-[32.3px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none scale-x-95 scale-y-95">
          <Button />
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center px-[24px] py-[10px] relative rounded-[9999px] shrink-0" data-name="Button" style={{ backgroundImage: "linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)" }}>
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[9999px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#fff6ff] text-[14px] text-center w-[79.55px]">
        <p className="leading-[20px]">Get Started</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex gap-[17.01px] items-center pl-px relative shrink-0" data-name="Container">
      <ButtonCssTransform />
      <Button1 />
    </div>
  );
}

function Container() {
  return (
    <div className="h-[80px] max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between max-w-[inherit] pl-[32px] pr-[32.02px] relative size-full">
          <Container1 />
          <Container2 />
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function TopNavBar() {
  return (
    <div className="absolute backdrop-blur-[12px] bg-[rgba(255,255,255,0.7)] content-stretch flex flex-col items-start left-0 pb-px top-0 w-[1280px] z-[3]" data-name="TopNavBar">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <Container />
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="absolute bg-white content-stretch flex items-start justify-center left-[542.98px] px-[17px] py-[7px] rounded-[9999px] top-[96px]" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[rgba(175,178,179,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[17px] justify-center leading-[0] relative shrink-0 text-[#6d5586] text-[11px] text-center tracking-[1.65px] uppercase w-[160.03px]">
        <p className="leading-[16.5px]">Powered by Gemini AI</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[192px] max-w-[896px] right-[192px] top-[158.5px]" data-name="Heading 1">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[144px] justify-center leading-[0] relative shrink-0 text-[#2f3334] text-[72px] text-center tracking-[-1.8px] w-[827.39px]">
        <p className="leading-[72px] mb-0">Turn YouTube Videos into</p>
        <p className="bg-clip-text leading-[72px] text-[transparent]" style={{ backgroundImage: "linear-gradient(131.611deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)" }}>
          Smart Summaries
        </p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[304px] max-w-[672px] right-[304px] top-[326.5px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal h-[56px] justify-center leading-[0] relative shrink-0 text-[#5c6060] text-[20px] text-center w-[611.27px]">
        <p className="leading-[28px] mb-0">Paste a link and instantly extract key insights with AI. Save hours of</p>
        <p className="leading-[28px]">watching and get straight to the value.</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[10px] relative shrink-0 w-[60px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 10">
        <g id="Container">
          <path d={svgPaths.p1b1c7200} fill="var(--fill-0, #AFB2B3)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#777b7c] text-[18px] w-full">
        <p className="leading-[normal]">Paste YouTube URL here...</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[11px] pt-[10px] px-[12px] relative w-full">
          <Container8 />
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Container">
          <path d={svgPaths.p11c2d500} fill="var(--fill-0, #FFF6FF)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative rounded-[9999px] shrink-0" data-name="Button" style={{ backgroundImage: "linear-gradient(134.743deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[32px] py-[16px] relative">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.02px_0_0] rounded-[9999px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#fff6ff] text-[16px] text-center tracking-[0.4px] w-[130.5px]">
          <p className="leading-[24px]">Summarize Now</p>
        </div>
        <Container9 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white h-[80px] relative rounded-[9999px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.5)] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_20px_40px_0px_rgba(47,51,52,0.06)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[9px] relative size-full">
          <Container7 />
          <Input />
          <Button2 />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="absolute blur-[4px] inset-[-4px] opacity-10 rounded-[9999px]" data-name="Gradient+Blur" style={{ backgroundImage: "linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)" }} />
      <BackgroundBorderShadow1 />
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p1d9bcc00} fill="var(--fill-0, #AFB2B3)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative self-stretch shrink-0" data-name="Container">
      <Container12 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#afb2b3] text-[12px] text-center tracking-[0.6px] uppercase w-[118.02px]">
        <p className="leading-[16px]">Instant Analysis</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p1d9bcc00} fill="var(--fill-0, #AFB2B3)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative self-stretch shrink-0" data-name="Container">
      <Container14 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#afb2b3] text-[12px] text-center tracking-[0.6px] uppercase w-[168.56px]">
        <p className="leading-[16px]">Timestamped Key Points</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p1d9bcc00} fill="var(--fill-0, #AFB2B3)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative self-stretch shrink-0" data-name="Container">
      <Container16 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#afb2b3] text-[12px] text-center tracking-[0.6px] uppercase w-[116.23px]">
        <p className="leading-[16px]">Multi-Language</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex gap-[16px] h-[16px] items-start justify-center relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container13 />
      <Container15 />
    </div>
  );
}

function SummaryInputComponent() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[256px] max-w-[768px] right-[256px] top-[446.5px]" data-name="Summary Input Component">
      <Container6 />
      <Container10 />
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[20px] relative shrink-0 w-[24.375px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.375 20">
        <g id="Container">
          <path d={svgPaths.p1f38cd00} fill="var(--fill-0, #2A6772)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-white relative rounded-[16px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 size-[64px]" data-name="Background+Shadow">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container17 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] relative shrink-0 text-[#2f3334] text-[24px] w-[161.41px]">
        <p className="leading-[32px]">Editorial Style</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[12px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal h-[48px] justify-center leading-[0] relative shrink-0 text-[#5c6060] text-[16px] w-[393.92px]">
        <p className="leading-[24px] mb-0">Summaries are crafted into beautiful, readable</p>
        <p className="leading-[24px]">articles. Perfect for newsletters or personal archives.</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#eceeee] h-[4px] overflow-clip relative rounded-[9999px] shrink-0 w-full" data-name="Background">
      <div className="absolute inset-[0_33.34%_0_0]" data-name="Gradient" style={{ backgroundImage: "linear-gradient(133.807deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)" }} />
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 w-[393.92px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative w-full">
        <Heading1 />
        <Container19 />
        <Background />
      </div>
    </div>
  );
}

function SmallCard() {
  return (
    <div className="bg-[#f3f4f4] col-[8/span_5] h-[400px] justify-self-stretch relative rounded-[32px] row-1 shrink-0" data-name="Small Card 1">
      <div aria-hidden="true" className="absolute border border-[rgba(175,178,179,0.1)] border-solid inset-0 pointer-events-none rounded-[32px] shadow-[0px_20px_40px_0px_rgba(47,51,52,0.02)]" />
      <div className="content-stretch flex flex-col items-start justify-between p-[41px] relative size-full">
        <BackgroundShadow />
        <Container18 />
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute left-1/2 opacity-20 right-[0.14%] top-px" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[32px] relative w-full">
        <div className="relative shrink-0 size-[90px]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 90 90">
            <path d={svgPaths.p18334080} fill="var(--fill-0, #6D5586)" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#6d5586] text-[10px] tracking-[1px] uppercase w-full">
        <p className="leading-[15px]">Visual Intelligence</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#2f3334] text-[30px] w-full">
        <p className="leading-[36px]">Context-Aware Insights</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[448px] relative shrink-0 w-[448px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal h-[48px] justify-center leading-[0] relative shrink-0 text-[#5c6060] text-[16px] w-[421.28px]">
        <p className="leading-[24px] mb-0">{`Our AI doesn't just transcribe; it understands visual cues,`}</p>
        <p className="leading-[24px]">charts, and diagrams to give you a complete picture.</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative w-full">
        <Container22 />
        <Heading2 />
        <Container23 />
      </div>
    </div>
  );
}

function LargeCard() {
  return (
    <div className="backdrop-blur-[10px] bg-white col-[1/span_7] h-[400px] justify-self-stretch relative rounded-[32px] row-1 shrink-0" data-name="Large Card">
      <div className="flex flex-col justify-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-end p-[41px] relative size-full">
          <Container20 />
          <Container21 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.8)] border-solid inset-0 pointer-events-none rounded-[32px] shadow-[0px_20px_40px_0px_rgba(47,51,52,0.04)]" />
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[33px] right-[33px] top-[81px]" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] relative shrink-0 text-[#2f3334] text-[20px] w-[128.31px]">
        <p className="leading-[28px]">Global Reach</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[33px] right-[33px] top-[117px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal h-[40px] justify-center leading-[0] relative shrink-0 text-[#5c6060] text-[14px] w-[320.25px]">
        <p className="leading-[20px] mb-0">Translate any YouTube video from 50+ languages</p>
        <p className="leading-[20px]">into clear English insights instantly.</p>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="backdrop-blur-[10px] bg-white col-[1/span_4] h-[190px] justify-self-stretch relative rounded-[32px] row-2 shrink-0" data-name="Card 3">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.8)] border-solid inset-0 pointer-events-none rounded-[32px] shadow-[0px_20px_40px_0px_rgba(47,51,52,0.04)]" />
      <div className="absolute h-[20px] left-[34px] top-[35px] w-[22.1px]" data-name="Icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.1 20">
          <path d={svgPaths.p37372a00} fill="var(--fill-0, #77556A)" id="Icon" />
        </svg>
      </div>
      <Heading3 />
      <Container24 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[33px] right-[33px] top-[81px]" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] relative shrink-0 text-[#2f3334] text-[20px] w-[113.63px]">
        <p className="leading-[28px]">Omni-Sync</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[33px] right-[33px] top-[117px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal h-[40px] justify-center leading-[0] relative shrink-0 text-[#5c6060] text-[14px] w-[271.2px]">
        <p className="leading-[20px] mb-0">Export your summaries directly to Notion,</p>
        <p className="leading-[20px]">Obsidian, or Slack with one click.</p>
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="backdrop-blur-[10px] bg-white col-[5/span_4] h-[190px] justify-self-stretch relative rounded-[32px] row-2 shrink-0" data-name="Card 4">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.8)] border-solid inset-0 pointer-events-none rounded-[32px] shadow-[0px_20px_40px_0px_rgba(47,51,52,0.04)]" />
      <div className="absolute h-[16px] left-[37px] top-[37px] w-[20px]" data-name="Icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 16">
          <path d={svgPaths.p2914db00} fill="var(--fill-0, #6D5586)" id="Icon" />
        </svg>
      </div>
      <Heading4 />
      <Container25 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[32px] right-[31.99px] top-[80px]" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] relative shrink-0 text-[#fff6ff] text-[20px] w-[112.95px]">
        <p className="leading-[28px]">Hyper-Fast</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[32px] opacity-90 right-[31.99px] top-[116px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal h-[40px] justify-center leading-[0] relative shrink-0 text-[#fff6ff] text-[14px] w-[313.84px]">
        <p className="leading-[20px] mb-0">A 2-hour podcast analyzed in under 15 seconds.</p>
        <p className="leading-[20px]">Efficiency redefined for the modern learner.</p>
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="col-[9/span_4] h-[190px] justify-self-stretch relative rounded-[32px] row-2 shrink-0" data-name="Card 5" style={{ backgroundImage: "linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)" }}>
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.01px_0_0] rounded-[32px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-name="Card 5:shadow" />
      <div className="absolute h-[20px] left-[36px] top-[34px] w-[16px]" data-name="Icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
          <path d={svgPaths.p12df5c00} fill="var(--fill-0, #FFF6FF)" id="Icon" />
        </svg>
      </div>
      <Heading5 />
      <Container26 />
    </div>
  );
}

function BentoGridFeaturesAsymmetricLayout() {
  return (
    <div className="absolute gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[__400px_190px] left-[32px] right-[32px] top-[666.5px]" data-name="Bento Grid Features (Asymmetric Layout)">
      <SmallCard />
      <LargeCard />
      <Card />
      <Card1 />
      <Card2 />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="h-[1408.5px] max-w-[1280px] relative shrink-0 w-full z-[5]" data-name="Hero Section">
      <BackgroundBorderShadow />
      <Heading />
      <Container5 />
      <SummaryInputComponent />
      <BentoGridFeaturesAsymmetricLayout />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-white content-stretch flex h-[24px] items-center pb-[5px] pt-[4px] px-[12px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#afb2b3] text-[10px] tracking-[-0.5px] uppercase w-[109.47px]">
        <p className="leading-[15px]">Summary Dashboard</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col h-[24px] items-start pl-[16px] relative shrink-0" data-name="Margin">
      <Background1 />
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative w-full">
        <div className="bg-[rgba(247,106,128,0.4)] rounded-[9999px] shrink-0 size-[12px]" data-name="Overlay" />
        <div className="bg-[rgba(177,236,248,0.4)] rounded-[9999px] shrink-0 size-[12px]" data-name="Overlay" />
        <div className="bg-[rgba(224,195,252,0.4)] rounded-[9999px] shrink-0 size-[12px]" data-name="Overlay" />
        <Margin />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <div className="h-[32px] rounded-[9999px] shrink-0 w-[96px]" data-name="Gradient" style={{ backgroundImage: "linear-gradient(135deg, rgb(109, 85, 134) 0%, rgb(177, 236, 248) 50%, rgb(253, 208, 234) 100%)" }} />
      <div className="bg-[rgba(255,255,255,0.8)] h-[32px] rounded-[9999px] shrink-0 w-[96px]" data-name="Overlay" />
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Margin">
      <Container30 />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#6d5586] h-[8px] rounded-[9999px] shrink-0 w-[7.63px]" data-name="Background" />
      <div className="bg-[rgba(255,255,255,0.4)] flex-[1_0_0] h-[12px] min-h-px min-w-px rounded-[9999px]" data-name="Overlay" />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#6d5586] rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <div className="bg-[rgba(255,255,255,0.4)] h-[12px] rounded-[9999px] shrink-0 w-[412.5px]" data-name="Overlay" />
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Container32 />
      <Container33 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[32px] relative shrink-0 w-full" data-name="Margin">
      <Container31 />
    </div>
  );
}

function Container29() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[16px] items-start justify-self-stretch relative row-1 self-start shrink-0" data-name="Container">
      <div className="bg-[rgba(255,255,255,0.6)] h-[40px] rounded-[9999px] shrink-0 w-[371.25px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.6)] h-[16px] rounded-[9999px] shrink-0 w-full" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.6)] h-[16px] rounded-[9999px] shrink-0 w-full" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.6)] h-[16px] rounded-[9999px] shrink-0 w-[412.5px]" data-name="Overlay" />
      <Margin1 />
      <Margin2 />
    </div>
  );
}

function Ab6AXuDkiErbnrz0Iayj6RxtoxT2CzYsp7Mktr0ZikTYjUaDzDzfXRy85ZalLwicAyf6MZlRcIs2Rahi7E3LdsWZn1ZwkS7Hn3SHfWpWou5VJilby3U3PqsRfyfxZRnJjgWcOi3MaJ6UTvYKdMsagqfmJ38SvAvEgnZe2PAVcq0LUbFn0P82HorPsBnBnkVehSxCqOjlHCiLqro1GdT27EqxdFgjDWwCQjPktFuSaD2SHTwxjnnpcntePSj6W51Qy2OEpEwhAk() {
  return (
    <div className="h-[262.44px] relative rounded-[16px] shrink-0 w-full" data-name="AB6AXuDkiErbnrz0iayj6RxtoxT2CZYsp7MKTR0ZikTYjUaDZDzfXRy-85ZalLwicAYF6mZlRcIS2RAHI7e3_LdsWZn1ZWK-s_7Hn3sHFWpWou5vJILBY3u3pqsRfyfxZRnJjg-WCOi3maJ6U-TvYKdMsagqfmJ38SvAVEgnZE2pAVcq0LUbFn-0p82HorPsBnBNKVehSXCqOjlHCiLqro1gdT27EQXDFgjDWwCQjPktFUSaD2sH-twxjnnpcnteP_Sj6W51Qy2oEPEwhAk">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16px]">
        <img alt="" className="absolute h-[182.52%] left-0 max-w-none top-[-41.26%] w-full" src={imgAb6AXuDkiErbnrz0Iayj6RxtoxT2CzYsp7Mktr0ZikTYjUaDzDzfXRy85ZalLwicAyf6MZlRcIs2Rahi7E3LdsWZn1ZwkS7Hn3SHfWpWou5VJilby3U3PqsRfyfxZRnJjgWcOi3MaJ6UTvYKdMsagqfmJ38SvAvEgnZe2PAVcq0LUbFn0P82HorPsBnBnkVehSxCqOjlHCiLqro1GdT27EqxdFgjDWwCQjPktFuSaD2SHTwxjnnpcntePSj6W51Qy2OEpEwhAk} />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[21px] relative shrink-0 w-[16.5px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5 21">
        <g id="Container">
          <path d={svgPaths.paaf5680} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorderOverlayBlur() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(255,255,255,0.2)] content-stretch flex items-center justify-center p-px relative rounded-[9999px] shrink-0 size-[64px]" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container35 />
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex inset-0 items-center justify-center" data-name="Container">
      <OverlayBorderOverlayBlur />
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="bg-white col-1 justify-self-stretch relative rounded-[32px] row-1 self-start shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0" data-name="Background+Shadow">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[8px] relative w-full">
          <Ab6AXuDkiErbnrz0Iayj6RxtoxT2CzYsp7Mktr0ZikTYjUaDzDzfXRy85ZalLwicAyf6MZlRcIs2Rahi7E3LdsWZn1ZwkS7Hn3SHfWpWou5VJilby3U3PqsRfyfxZRnJjgWcOi3MaJ6UTvYKdMsagqfmJ38SvAvEgnZe2PAVcq0LUbFn0P82HorPsBnBnkVehSxCqOjlHCiLqro1GdT27EqxdFgjDWwCQjPktFuSaD2SHTwxjnnpcntePSj6W51Qy2OEpEwhAk />
          <Container34 />
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_288px] relative w-full">
        <Container29 />
        <BackgroundShadow1 />
      </div>
    </div>
  );
}

function PreviewSection() {
  return (
    <div className="bg-[#f3f4f4] relative rounded-[32px] shrink-0 w-[1088px] z-[4]" data-name="Preview Section">
      <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[33px] relative rounded-[inherit] w-full">
        <Container27 />
        <Container28 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(175,178,179,0.2)] border-solid inset-0 pointer-events-none rounded-[32px]" />
    </div>
  );
}

function Main() {
  return (
    <div className="content-stretch flex flex-col isolate items-center min-h-[2175px] overflow-clip pb-[284.5px] pt-[80px] relative shrink-0 w-full z-[2]" data-name="Main" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1280 2175\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(181.02 0 0 307.59 0 0)\\'><stop stop-color=\\'rgba(221,215,229,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(221,215,229,0)\\' offset=\\'0.5\\'/></radialGradient></defs></svg>'), url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1280 2175\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(90.51 0 0 307.59 640 0)\\'><stop stop-color=\\'rgba(223,247,251,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(223,247,251,0)\\' offset=\\'0.5\\'/></radialGradient></defs></svg>'), url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1280 2175\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(181.02 0 0 307.59 1280 0)\\'><stop stop-color=\\'rgba(253,231,243,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(253,231,243,0)\\' offset=\\'0.5\\'/></radialGradient></defs></svg>'), linear-gradient(90deg, rgb(249, 249, 249) 0%, rgb(249, 249, 249) 100%)" }}>
      <HeroSection />
      <PreviewSection />
      <div className="absolute bg-[#fdd0ea] blur-[20px] bottom-0 h-[320px] left-[33.33%] opacity-40 right-[41.67%] rounded-[9999px] z-[3]" data-name="Background+Blur" />
      <div className="-translate-y-1/2 absolute bg-[#b1ecf8] blur-[20px] opacity-40 right-[-40px] rounded-[9999px] size-[256px] top-[calc(50%+128px)] z-[2]" data-name="Background+Blur" />
      <div className="absolute bg-[#e0c3fc] blur-[20px] left-[-80px] opacity-40 rounded-[9999px] size-[384px] top-[80px] z-[1]" data-name="Floating Elements" />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[64.98px]">
        <p className="leading-[20px]">VidSigma</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] tracking-[0.88px] uppercase w-[277.59px]">
        <p className="leading-[16.5px]">© 2024 VidSigma. Editorial Intelligence.</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] tracking-[0.88px] uppercase w-[51.61px]">
        <p className="leading-[16.5px]">Twitter</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] tracking-[0.88px] uppercase w-[57.36px]">
        <p className="leading-[16.5px]">LinkedIn</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[11px] tracking-[0.88px] uppercase w-[46.59px]">
        <p className="leading-[16.5px]">GitHub</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="Container">
      <Link2 />
      <Link3 />
      <Link4 />
    </div>
  );
}

function Container36() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between max-w-[inherit] pl-[32px] pr-[32.02px] relative w-full">
          <Container37 />
          <Container38 />
          <Container39 />
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[48px] pt-[49px] relative shrink-0 w-full z-[1]" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t inset-0 pointer-events-none" />
      <Container36 />
    </div>
  );
}

export default function Body() {
  return (
    <div className="bg-[#f9f9f9] content-stretch flex flex-col isolate items-start relative size-full" data-name="Body">
      <TopNavBar />
      <Main />
      <Footer />
    </div>
  );
}