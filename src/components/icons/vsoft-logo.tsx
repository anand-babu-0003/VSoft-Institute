import type { SVGProps } from 'react';

export function VSoftLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 40"
      width="160"
      height="40"
      aria-label="VSoft Logo"
      {...props}
    >
      <g className="fill-primary">
        <path d="M22.5,5 L15,35 L7.5,5 H0 l11.25,35 H18.75 L30,5 H22.5 Z" />
      </g>
      <text
        x="38"
        y="29"
        fontFamily="'Space Grotesk', sans-serif"
        fontSize="28"
        fontWeight="bold"
        className="fill-foreground"
      >
        Soft
      </text>
    </svg>
  );
}
