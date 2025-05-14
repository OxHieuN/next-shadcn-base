import { ComponentProps } from "react";

export const XCircleIcon = (props: ComponentProps<"svg">) => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M1 18C1 8.61116 8.61116 1 18 1C27.3888 1 35 8.61116 35 18C35 27.3888 27.3888 35 18 35C8.61116 35 1 27.3888 1 18Z"
      stroke="#ECEEF2"
      strokeWidth="2"
    />
    <path
      d="M23 13L13 23M13 13L23 23"
      stroke="#828EAE"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
