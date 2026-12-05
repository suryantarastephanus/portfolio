import type { SVGAttributes } from 'react';

export default function AppLogoIcon(props: SVGAttributes<SVGElement>) {
    return (
        <svg
            {...props}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="14"
                fill="#0B0F17"
                stroke="#1E293B"
                strokeWidth="3"
            />
            <rect
                x="7"
                y="7"
                width="50"
                height="50"
                rx="10"
                fill="#111622"
            />
            <path
                d="M17 20H39"
                stroke="#F8FAFC"
                strokeWidth="5.5"
                strokeLinecap="round"
            />
            <path
                d="M28 20V45"
                stroke="#F8FAFC"
                strokeWidth="5.5"
                strokeLinecap="round"
            />
            <path
                d="M37 44H47"
                stroke="#3B82F6"
                strokeWidth="5"
                strokeLinecap="round"
            />
            <circle cx="49" cy="15" r="4.5" fill="#10B981" />
        </svg>
    );
}
