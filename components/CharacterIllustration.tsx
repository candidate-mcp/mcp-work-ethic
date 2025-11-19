
import React from 'react';
import { TemperamentType } from '../types';

interface CharacterIllustrationProps {
  resultType: TemperamentType;
}

// Type A: 곰베이비 (Bear Baby)
const IconA: React.FC = () => (
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <defs>
        <linearGradient id="grad-bear-hood-a" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#A37B52" />
            <stop offset="100%" stopColor="#7B5C3E" />
        </linearGradient>
        <linearGradient id="grad-bear-ear-inner-a" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFDDC9" />
            <stop offset="100%" stopColor="#F5C6B1" />
        </linearGradient>
        <linearGradient id="grad-face-a" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFF0E5" />
            <stop offset="100%" stopColor="#FFE0D0" />
        </linearGradient>
    </defs>
    <g transform="translate(0, 10)">
        {/* Body */}
        <path d="M 60 170 C 60 120, 140 120, 140 170 C 120 180, 80 180, 60 170 Z" fill="url(#grad-bear-hood-a)" />
        {/* Head */}
        <path d="M 100,20 C 60,20 40,60 40,100 C 40,140 60,160 100,160 C 140,160 160,140 160,100 C 160,60 140,20 100,20 Z" fill="url(#grad-bear-hood-a)" />
        {/* Face cutout */}
        <circle cx="100" cy="95" r="48" fill="url(#grad-face-a)" />
        {/* Ears */}
        <circle cx="60" cy="40" r="18" fill="url(#grad-bear-hood-a)" />
        <circle cx="140" cy="40" r="18" fill="url(#grad-bear-hood-a)" />
        <circle cx="60" cy="40" r="12" fill="url(#grad-bear-ear-inner-a)" />
        <circle cx="140" cy="40" r="12" fill="url(#grad-bear-ear-inner-a)" />
        {/* Eyes */}
        <path d="M 80 85 C 85 78, 95 78, 100 85" fill="none" stroke="#6D4C41" strokeWidth="3" strokeLinecap="round" />
        <path d="M 120 85 C 115 78, 105 78, 100 85" fill="none" stroke="#6D4C41" strokeWidth="3" strokeLinecap="round" />
        {/* Eyebrows */}
        <path d="M 80 75 Q 87 72, 94 75" fill="none" stroke="#6D4C41" strokeWidth="3" strokeLinecap="round"/>
        <path d="M 120 75 Q 113 72, 106 75" fill="none" stroke="#6D4C41" strokeWidth="3" strokeLinecap="round"/>
        {/* Mouth */}
        <path d="M 95 110 Q 100 115, 105 110" fill="none" stroke="#6D4C41" strokeWidth="3" strokeLinecap="round" />
    </g>
</svg>
);


// Type B: 토끼베이비 (Rabbit Baby)
const IconB: React.FC = () => (
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <defs>
        <linearGradient id="grad-rabbit-hood-b" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F0F0F0" />
        </linearGradient>
        <linearGradient id="grad-rabbit-ear-inner-b" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFD1DC" />
            <stop offset="100%" stopColor="#FFB3C1" />
        </linearGradient>
        <linearGradient id="grad-face-b" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFF0E5" />
            <stop offset="100%" stopColor="#FFE0D0" />
        </linearGradient>
    </defs>
     <g>
        {/* Body */}
        <path d="M 60 180 C 60 130, 140 130, 140 180 C 120 190, 80 190, 60 180 Z" fill="url(#grad-rabbit-hood-b)" />
        {/* Head */}
        <path d="M 100,50 C 60,50 40,90 40,130 C 40,170 60,190 100,190 C 140,190 160,170 160,130 C 160,90 140,50 100,50 Z" fill="url(#grad-rabbit-hood-b)" />
        {/* Face cutout */}
        <circle cx="100" cy="125" r="48" fill="url(#grad-face-b)" />
        {/* Ears */}
        <path d="M 70 60 C 60 0, 90 0, 80 60 Z" fill="url(#grad-rabbit-hood-b)" stroke="#B0A8B9" strokeWidth="2" />
        <path d="M 130 60 C 140 0, 110 0, 120 60 Z" fill="url(#grad-rabbit-hood-b)" stroke="#B0A8B9" strokeWidth="2" />
        <path d="M 75 55 C 70 20, 85 20, 80 55 Z" fill="url(#grad-rabbit-ear-inner-b)" />
        <path d="M 125 55 C 130 20, 115 20, 120 55 Z" fill="url(#grad-rabbit-ear-inner-b)" />
        {/* Eyes */}
        <path d="M 80 115 C 85 108, 95 108, 100 115" fill="none" stroke="#8A7F9A" strokeWidth="3" strokeLinecap="round" />
        <path d="M 120 115 C 115 108, 105 108, 100 115" fill="none" stroke="#8A7F9A" strokeWidth="3" strokeLinecap="round" />
        {/* Eyebrows */}
        <path d="M 80 105 Q 87 102, 94 105" fill="none" stroke="#8A7F9A" strokeWidth="3" strokeLinecap="round"/>
        <path d="M 120 105 Q 113 102, 106 105" fill="none" stroke="#8A7F9A" strokeWidth="3" strokeLinecap="round"/>
        {/* Mouth */}
        <path d="M 95 140 Q 100 145, 105 140" fill="none" stroke="#8A7F9A" strokeWidth="3" strokeLinecap="round" />
    </g>
</svg>
);


// Type C: 쥐베이비 (Mouse Baby)
const IconC: React.FC = () => (
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <defs>
        <linearGradient id="grad-mouse-hood-c" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#C5C5C5" />
            <stop offset="100%" stopColor="#9E9E9E" />
        </linearGradient>
        <linearGradient id="grad-mouse-ear-inner-c" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFD1DC" />
            <stop offset="100%" stopColor="#FFB3C1" />
        </linearGradient>
        <linearGradient id="grad-face-c" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFF0E5" />
            <stop offset="100%" stopColor="#FFE0D0" />
        </linearGradient>
    </defs>
    <g transform="translate(0, 10)">
        {/* Body */}
        <path d="M 60 170 C 60 120, 140 120, 140 170 C 120 180, 80 180, 60 170 Z" fill="url(#grad-mouse-hood-c)" />
        {/* Head */}
        <path d="M 100,20 C 60,20 40,60 40,100 C 40,140 60,160 100,160 C 140,160 160,140 160,100 C 160,60 140,20 100,20 Z" fill="url(#grad-mouse-hood-c)" />
        {/* Face cutout */}
        <circle cx="100" cy="95" r="48" fill="url(#grad-face-c)" />
        {/* Ears */}
        <circle cx="55" cy="45" r="28" fill="url(#grad-mouse-hood-c)" />
        <circle cx="145" cy="45" r="28" fill="url(#grad-mouse-hood-c)" />
        <circle cx="55" cy="45" r="20" fill="url(#grad-mouse-ear-inner-c)" />
        <circle cx="145" cy="45" r="20" fill="url(#grad-mouse-ear-inner-c)" />
        {/* Eyes */}
        <path d="M 80 85 C 85 78, 95 78, 100 85" fill="none" stroke="#616161" strokeWidth="3" strokeLinecap="round" />
        <path d="M 120 85 C 115 78, 105 78, 100 85" fill="none" stroke="#616161" strokeWidth="3" strokeLinecap="round" />
        {/* Eyebrows */}
        <path d="M 80 75 Q 87 72, 94 75" fill="none" stroke="#616161" strokeWidth="3" strokeLinecap="round"/>
        <path d="M 120 75 Q 113 72, 106 75" fill="none" stroke="#616161" strokeWidth="3" strokeLinecap="round"/>
        {/* Mouth */}
        <path d="M 95 110 Q 100 115, 105 110" fill="none" stroke="#616161" strokeWidth="3" strokeLinecap="round" />
    </g>
</svg>
);


// Type D: 개구리베이비 (Frog Baby)
const IconD: React.FC = () => (
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <defs>
        <linearGradient id="grad-frog-hood-d" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#9CCC65" />
            <stop offset="100%" stopColor="#7CB342" />
        </linearGradient>
        <radialGradient id="grad-frog-eye-d">
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="#F1F8E9" />
        </radialGradient>
        <linearGradient id="grad-frog-cheek-d" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFB74D" />
            <stop offset="100%" stopColor="#FB8C00" />
        </linearGradient>
        <linearGradient id="grad-face-d" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FFF0E5" />
            <stop offset="100%" stopColor="#FFE0D0" />
        </linearGradient>
    </defs>
    <g transform="translate(0, 10)">
        {/* Body */}
        <path d="M 60 170 C 60 120, 140 120, 140 170 C 120 180, 80 180, 60 170 Z" fill="url(#grad-frog-hood-d)" />
        {/* Head */}
        <path d="M 100,35 C 60,35 40,75 40,115 C 40,155 60,175 100,175 C 140,175 160,155 160,115 C 160,75 140,35 100,35 Z" fill="url(#grad-frog-hood-d)" />
        {/* Face cutout */}
        <circle cx="100" cy="110" r="48" fill="url(#grad-face-d)" />
        {/* Eyes */}
        <circle cx="75" cy="40" r="20" fill="url(#grad-frog-eye-d)" stroke="#558B2F" strokeWidth="2"/>
        <circle cx="125" cy="40" r="20" fill="url(#grad-frog-eye-d)" stroke="#558B2F" strokeWidth="2"/>
        <circle cx="75" cy="40" r="8" fill="#424242" />
        <circle cx="125" cy="40" r="8" fill="#424242" />

        {/* Inner face eyes (sad) */}
        <path d="M 80 100 C 85 93, 95 93, 100 100" fill="none" stroke="#558B2F" strokeWidth="3" strokeLinecap="round" />
        <path d="M 120 100 C 115 93, 105 93, 100 100" fill="none" stroke="#558B2F" strokeWidth="3" strokeLinecap="round" />
        {/* Eyebrows */}
        <path d="M 80 90 Q 87 87, 94 90" fill="none" stroke="#558B2F" strokeWidth="3" strokeLinecap="round"/>
        <path d="M 120 90 Q 113 87, 106 90" fill="none" stroke="#558B2F" strokeWidth="3" strokeLinecap="round"/>

        {/* Cheeks */}
        <circle cx="70" cy="120" r="10" fill="url(#grad-frog-cheek-d)"/>
        <circle cx="130" cy="120" r="10" fill="url(#grad-frog-cheek-d)"/>
        {/* Mouth */}
        <path d="M 95 125 Q 100 130, 105 125" fill="none" stroke="#558B2F" strokeWidth="3" strokeLinecap="round" />
    </g>
</svg>
);


const CharacterIllustration: React.FC<CharacterIllustrationProps> = ({ resultType }) => {
  switch (resultType) {
    case TemperamentType.A:
      return <IconA />;
    case TemperamentType.B:
      return <IconB />;
    case TemperamentType.C:
      return <IconC />;
    case TemperamentType.D:
      return <IconD />;
    default:
      return null;
  }
};

export default CharacterIllustration;
