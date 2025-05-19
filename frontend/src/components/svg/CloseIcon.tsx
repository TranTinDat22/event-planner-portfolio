import { SVGProps } from "react";

/**
 * CloseIcon component renders a close (X) SVG icon.
 * 
 * @param props - SVG props to customize the icon (e.g., className, style, etc.)
 * @returns JSX.Element representing the close icon
 */
const CloseIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        xmlSpace="preserve"
        width={20}
        height={20}
        stroke="#000"
        viewBox="0 0 512 512"
        {...props}
    >
        {/* The path draws an "X" shape for the close icon */}
        <path
            className="fill-current"
            d="m355.269 191.767-35.036-35.036L256 220.964l-64.233-64.233-35.036 35.036L220.964 256l-64.233 64.233 35.036 35.036L256 291.036l64.233 64.233 35.036-35.036L291.036 256z"
        />
    </svg>
);

export default CloseIcon;
