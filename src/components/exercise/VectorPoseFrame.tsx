import type { VectorPoseKey } from '../../types/exercise';
import { renderWave2VectorPose } from './Wave2VectorPoseFrames';
import { isWave3VectorPoseKey, renderWave3VectorPose } from './Wave3VectorPoseFrames';

interface VectorPoseFrameProps {
  poseKey: VectorPoseKey;
  className?: string;
}

export function VectorPoseFrame({ poseKey, className = 'w-full h-auto block' }: VectorPoseFrameProps) {
  const svgClassName = `vector-pose-svg ${className}`.trim();
  const markerId = `arrow-${poseKey}`;
  const arrowDef = (
    <defs>
      <marker
        id={markerId}
        viewBox="0 0 10 10"
        refX="7"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
      </marker>
    </defs>
  );

  const m = `url(#${markerId})`;

  switch (poseKey) {
    /* =================== 1. PUSH-UP =================== */
    case 'pushup-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="56" y1="150" x2="220" y2="82" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="60" y1="160" x2="122" y2="132" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="122" y1="132" x2="198" y2="94" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="192" y1="100" x2="198" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="218" cy="84" r="13" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <circle cx="192" cy="100" r="4" fill="#dc2626" />
          <circle cx="122" cy="132" r="3.5" fill="#0f172a" />
          <line x1="124" y1="54" x2="124" y2="96" stroke="#0d9488" strokeWidth="2.5" markerEnd={m} />
          <text x="26" y="70" fontFamily="monospace" fontSize="10" fill="#0f766e" fontWeight="700">straight line</text>
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">180° hip lock • palms flat</text>
        </svg>
      );
    case 'pushup-bottom':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="56" y1="160" x2="222" y2="128" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="60" y1="162" x2="128" y2="148" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="128" y1="148" x2="196" y2="132" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <polyline points="196,132 174,142 198,165" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="218" cy="126" r="13" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <circle cx="174" cy="142" r="4" fill="#7c3aed" />
          <path d="M 164 134 A 22 22 0 0 0 182 152" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <text x="114" y="110" fontFamily="monospace" fontSize="10" fill="#6d28d9" fontWeight="700">~45° tuck</text>
          <line x1="196" y1="142" x2="196" y2="162" stroke="#0d9488" strokeWidth="2" markerEnd={m} />
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">chest 1–2 in above floor</text>
        </svg>
      );
    case 'pushup-press':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="60" y1="160" x2="122" y2="132" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="122" y1="132" x2="198" y2="92" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="192" y1="98" x2="198" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="218" cy="82" r="13" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <circle cx="192" cy="98" r="4" fill="#dc2626" />
          <line x1="124" y1="104" x2="124" y2="60" stroke="#0d9488" strokeWidth="2.5" markerEnd={m} />
          <text x="58" y="78" fontFamily="monospace" fontSize="10" fill="#0f766e" fontWeight="700">drive up</text>
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">exhale • full lockout</text>
        </svg>
      );

    /* =================== 2. BARBELL BENCH PRESS =================== */
    case 'bench-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="64" y="128" width="136" height="10" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="80" y1="138" x2="80" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="184" y1="138" x2="184" y2="176" stroke="#475569" strokeWidth="3" />
          <polyline points="200,126 218,126 226,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="102" y1="122" x2="196" y2="122" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="84" cy="118" r="11" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <line x1="112" y1="120" x2="112" y2="62" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="112" cy="58" r="7" fill="#0f172a" /><circle cx="112" cy="58" r="2.5" fill="#fff" />
          <line x1="112" y1="42" x2="112" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="142" y1="62" x2="142" y2="104" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="150" y="84" fontFamily="monospace" fontSize="10" fill="#0f766e" fontWeight="700">lower to chest</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">eyes under bar • feet planted</text>
        </svg>
      );
    case 'bench-bottom':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="64" y="128" width="136" height="10" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="80" y1="138" x2="80" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="184" y1="138" x2="184" y2="176" stroke="#475569" strokeWidth="3" />
          <polyline points="200,126 218,126 226,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="102" y1="122" x2="196" y2="122" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="84" cy="118" r="11" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <polyline points="112,120 128,142 134,108" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="134" cy="106" r="7" fill="#0f172a" /><circle cx="134" cy="106" r="2.5" fill="#fff" />
          <path d="M 118 134 A 16 16 0 0 0 132 130" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <text x="128" y="84" fontFamily="monospace" fontSize="10" fill="#6d28d9" fontWeight="700">~45–60° tuck</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">light chest touch • glutes down</text>
        </svg>
      );
    case 'bench-press':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="64" y="128" width="136" height="10" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="80" y1="138" x2="80" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="184" y1="138" x2="184" y2="176" stroke="#475569" strokeWidth="3" />
          <polyline points="200,126 218,126 226,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="102" y1="122" x2="196" y2="122" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="84" cy="118" r="11" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <line x1="112" y1="120" x2="112" y2="62" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="112" cy="58" r="7" fill="#0f172a" /><circle cx="112" cy="58" r="2.5" fill="#fff" />
          <path d="M 136 106 Q 134 74 118 62" fill="none" stroke="#0d9488" strokeWidth="2.5" markerEnd={m} />
          <text x="148" y="84" fontFamily="monospace" fontSize="10" fill="#0f766e" fontWeight="700">J-arc back</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">press up &amp; back over shoulders</text>
        </svg>
      );

    /* =================== 3. ONE-ARM DUMBBELL ROW =================== */
    case 'row-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="78" y="122" width="134" height="12" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="92" y1="134" x2="92" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="196" y1="134" x2="196" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="96" y1="74" x2="210" y2="74" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="108" y1="86" x2="88" y2="174" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <polyline points="116,86 118,120 88,120" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="112" y1="86" x2="188" y2="86" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
          <circle cx="206" cy="82" r="12" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <line x1="184" y1="88" x2="196" y2="122" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="178" y1="90" x2="174" y2="152" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <rect x="160" y="150" width="28" height="10" rx="3" fill="#0f172a" />
          <text x="24" y="60" fontFamily="monospace" fontSize="9.5" fill="#64748b" fontWeight="700">flat parallel spine</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">full scapular stretch at bottom</text>
        </svg>
      );
    case 'row-pull':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="78" y="122" width="134" height="12" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="92" y1="134" x2="92" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="196" y1="134" x2="196" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="108" y1="86" x2="88" y2="174" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="112" y1="86" x2="188" y2="86" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
          <circle cx="206" cy="82" r="12" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <line x1="184" y1="88" x2="196" y2="122" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
          <polyline points="178,86 138,60 132,102" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="118" y="100" width="28" height="10" rx="3" fill="#0f172a" />
          <path d="M 170 150 Q 150 136 138 112" fill="none" stroke="#0d9488" strokeWidth="2.5" markerEnd={m} />
          <text x="116" y="44" fontFamily="monospace" fontSize="10" fill="#0f766e" fontWeight="700">elbow → hip</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">no torso twist • pause 1s</text>
        </svg>
      );
    case 'row-lower':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="78" y="122" width="134" height="12" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="92" y1="134" x2="92" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="196" y1="134" x2="196" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="108" y1="86" x2="88" y2="174" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="112" y1="86" x2="188" y2="86" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
          <circle cx="206" cy="82" r="12" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <line x1="184" y1="88" x2="196" y2="122" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="178" y1="90" x2="174" y2="152" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <rect x="160" y="150" width="28" height="10" rx="3" fill="#0f172a" />
          <line x1="150" y1="106" x2="162" y2="148" stroke="#0d9488" strokeWidth="2.5" strokeDasharray="3 3" markerEnd={m} />
          <text x="64" y="108" fontFamily="monospace" fontSize="10" fill="#0f766e" fontWeight="700">2s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • smooth return</text>
        </svg>
      );

    /* =================== 4. LAT PULLDOWN =================== */
    case 'pulldown-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="152" y1="12" x2="152" y2="38" stroke="#64748b" strokeWidth="1.5" />
          <line x1="118" y1="38" x2="186" y2="38" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <rect x="108" y="136" width="58" height="9" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="150" y="114" width="24" height="8" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <polyline points="130,134 166,134 168,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="130" y1="134" x2="132" y2="86" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="136" cy="70" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="132" y1="86" x2="152" y2="38" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="186" y1="48" x2="186" y2="86" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="194" y="68" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">pull down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">knees anchored • tall stretch</text>
        </svg>
      );
    case 'pulldown-pull':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="152" y1="12" x2="152" y2="90" stroke="#64748b" strokeWidth="1.5" />
          <line x1="118" y1="90" x2="186" y2="90" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <rect x="108" y="136" width="58" height="9" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="150" y="114" width="24" height="8" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <polyline points="130,134 166,134 168,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="130" y1="134" x2="120" y2="86" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="118" cy="70" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <polyline points="122,88 124,112 146,90" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="100" y1="90" x2="100" y2="132" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="26" y="76" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">~10–15° lean</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">bar to upper chest • never behind</text>
        </svg>
      );
    case 'pulldown-return':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="152" y1="12" x2="152" y2="38" stroke="#64748b" strokeWidth="1.5" />
          <line x1="118" y1="38" x2="186" y2="38" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <rect x="108" y="136" width="58" height="9" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="150" y="114" width="24" height="8" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <polyline points="130,134 166,134 168,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="130" y1="134" x2="132" y2="86" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="136" cy="70" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="132" y1="86" x2="152" y2="38" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="186" y1="90" x2="186" y2="46" stroke="#0d9488" strokeWidth="2.4" strokeDasharray="3 3" markerEnd={m} />
          <text x="194" y="68" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s control</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • full overhead reach</text>
        </svg>
      );

    /* =================== 5. DUMBBELL OVERHEAD PRESS =================== */
    case 'ohp-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="24" x2="140" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="118" cy="78" r="6" fill="#dc2626" /><circle cx="162" cy="78" r="6" fill="#dc2626" />
          <polyline points="118,78 100,92 100,66" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="162,78 180,92 180,66" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="88" y="60" width="24" height="9" rx="2.5" fill="#0f172a" />
          <rect x="168" y="60" width="24" height="9" rx="2.5" fill="#0f172a" />
          <line x1="204" y1="68" x2="204" y2="30" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="210" y="50" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">press</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">ear-level start • ribs stacked</text>
        </svg>
      );
    case 'ohp-mid':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="118" cy="78" r="6" fill="#dc2626" /><circle cx="162" cy="78" r="6" fill="#dc2626" />
          <polyline points="118,78 108,58 112,42" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="162,78 172,58 168,42" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="98" y="36" width="24" height="9" rx="2.5" fill="#0f172a" />
          <rect x="158" y="36" width="24" height="9" rx="2.5" fill="#0f172a" />
          <line x1="78" y1="74" x2="78" y2="34" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="16" y="54" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">straight up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">~30° forward elbow plane</text>
        </svg>
      );
    case 'ohp-lockout':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="16" x2="140" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="118" cy="78" r="6" fill="#dc2626" /><circle cx="162" cy="78" r="6" fill="#dc2626" />
          <line x1="118" y1="78" x2="120" y2="28" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="162" y1="78" x2="160" y2="28" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="108" y="22" width="24" height="9" rx="2.5" fill="#0f172a" />
          <rect x="148" y="22" width="24" height="9" rx="2.5" fill="#0f172a" />
          <text x="178" y="32" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">stacked</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">biceps by ears • zero arch</text>
        </svg>
      );

    /* =================== 6. DUMBBELL LATERAL RAISE =================== */
    case 'latraise-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="118" cy="78" r="6" fill="#dc2626" /><circle cx="162" cy="78" r="6" fill="#dc2626" />
          <line x1="118" y1="78" x2="112" y2="128" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="162" y1="78" x2="168" y2="128" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="102" y="126" width="18" height="8" rx="2" fill="#0f172a" />
          <rect x="160" y="126" width="18" height="8" rx="2" fill="#0f172a" />
          <path d="M 96 122 Q 72 104 68 82" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <path d="M 184 122 Q 208 104 212 82" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">tall posture • soft elbows</text>
        </svg>
      );
    case 'latraise-top':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="118" cy="78" r="6" fill="#dc2626" /><circle cx="162" cy="78" r="6" fill="#dc2626" />
          <line x1="60" y1="78" x2="220" y2="78" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="118" y1="78" x2="64" y2="82" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="162" y1="78" x2="216" y2="82" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="48" y="79" width="20" height="8" rx="2" fill="#0f172a" />
          <rect x="212" y="79" width="20" height="8" rx="2" fill="#0f172a" />
          <text x="196" y="64" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">shoulder ht</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">~20–30° forward • thumbs level</text>
        </svg>
      );
    case 'latraise-lower':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="118" cy="78" r="6" fill="#dc2626" /><circle cx="162" cy="78" r="6" fill="#dc2626" />
          <line x1="118" y1="78" x2="108" y2="126" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="162" y1="78" x2="172" y2="126" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="98" y="124" width="18" height="8" rx="2" fill="#0f172a" />
          <rect x="164" y="124" width="18" height="8" rx="2" fill="#0f172a" />
          <path d="M 70 84 Q 76 108 92 120" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <path d="M 210 84 Q 204 108 188 120" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="215" y="106" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • no swinging hips</text>
        </svg>
      );

    /* =================== 7. DEAD BUG =================== */
    case 'deadbug-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="158" x2="260" y2="158" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="88" y1="150" x2="176" y2="150" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="72" cy="144" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="98" y1="146" x2="98" y2="86" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <polyline points="176,148 176,104 222,104" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 164 114 L 186 114" stroke="#7c3aed" strokeWidth="1.5" fill="none" />
          <text x="190" y="92" fontFamily="monospace" fontSize="10" fill="#6d28d9" fontWeight="700">90° / 90°</text>
          <text x="24" y="182" fontFamily="monospace" fontSize="9" fill="#64748b">lower back pressed flat to floor</text>
        </svg>
      );
    case 'deadbug-reach':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="158" x2="260" y2="158" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="88" y1="150" x2="176" y2="150" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="72" cy="144" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="98" y1="146" x2="36" y2="132" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="98" y1="146" x2="98" y2="86" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <line x1="176" y1="148" x2="246" y2="138" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <polyline points="176,148 176,104 218,104" fill="none" stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="82" y1="108" x2="40" y2="122" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <line x1="202" y1="122" x2="242" y2="130" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="24" y="182" fontFamily="monospace" fontSize="9" fill="#64748b">exhale slow • zero arch gap</text>
        </svg>
      );
    case 'deadbug-return':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="158" x2="260" y2="158" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="88" y1="150" x2="176" y2="150" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="72" cy="144" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="98" y1="146" x2="98" y2="86" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <polyline points="176,148 176,104 222,104" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="56" y1="118" x2="88" y2="96" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="24" y="182" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • switch sides smoothly</text>
        </svg>
      );

    /* =================== 8. BARBELL BACK SQUAT =================== */
    case 'squat-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="36" x2="140" y2="176" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="138" y1="174" x2="144" y2="124" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="144" y1="124" x2="138" y2="100" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <line x1="138" y1="100" x2="142" y2="56" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="144" cy="40" r="11" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <circle cx="136" cy="58" r="7" fill="#0f172a" /><circle cx="136" cy="58" r="2.5" fill="#fff" />
          <line x1="172" y1="58" x2="172" y2="106" stroke="#0d9488" strokeWidth="2.5" markerEnd={m} />
          <text x="180" y="84" fontFamily="monospace" fontSize="10" fill="#0f766e" fontWeight="700">bar line</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">midfoot plumb • 360° brace</text>
        </svg>
      );
    case 'squat-bottom':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="54" x2="140" y2="176" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="134" y1="174" x2="158" y2="132" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="158" y1="132" x2="106" y2="134" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="106" y1="134" x2="138" y2="86" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="148" cy="70" r="11" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <circle cx="136" cy="86" r="7" fill="#0f172a" /><circle cx="136" cy="86" r="2.5" fill="#fff" />
          <path d="M 140 134 A 18 18 0 0 0 148 148" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <text x="172" y="140" fontFamily="monospace" fontSize="10" fill="#6d28d9" fontWeight="700">parallel</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hip crease ~ knee height • heels flat</text>
        </svg>
      );
    case 'squat-drive':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="36" x2="140" y2="176" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="138" y1="174" x2="144" y2="124" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="144" y1="124" x2="138" y2="100" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <line x1="138" y1="100" x2="142" y2="56" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="144" cy="40" r="11" fill="#fff" stroke="#0f172a" strokeWidth="3" />
          <circle cx="136" cy="58" r="7" fill="#0f172a" /><circle cx="136" cy="58" r="2.5" fill="#fff" />
          <line x1="172" y1="112" x2="172" y2="60" stroke="#0d9488" strokeWidth="2.5" markerEnd={m} />
          <text x="180" y="84" fontFamily="monospace" fontSize="10" fill="#0f766e" fontWeight="700">drive up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hips + chest rise together</text>
        </svg>
      );

    /* =================== 9. STANDING CALF RAISE =================== */
    case 'standcalf-stretch':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="110" y="158" width="90" height="18" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <polyline points="122,168 140,156 140,118" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="140" y1="118" x2="140" y2="62" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="140" cy="44" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="74" x2="178" y2="86" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <line x1="100" y1="128" x2="100" y2="162" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="28" y="146" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">2s stretch</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">knees straight • heels low</text>
        </svg>
      );
    case 'standcalf-top':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="110" y="158" width="90" height="18" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <polyline points="126,136 142,156 140,104" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="140" y1="104" x2="140" y2="50" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="140" cy="34" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="62" x2="178" y2="76" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <line x1="102" y1="148" x2="102" y2="112" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="34" y="128" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">peak rise</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">drive big toe • pause 1s</text>
        </svg>
      );
    case 'standcalf-lower':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="110" y="158" width="90" height="18" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <polyline points="122,164 140,156 140,116" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="140" y1="116" x2="140" y2="60" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="140" cy="42" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="102" y1="120" x2="102" y2="156" stroke="#0d9488" strokeWidth="2.4" strokeDasharray="3 3" markerEnd={m} />
          <text x="36" y="138" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">no bouncing at bottom</text>
        </svg>
      );

    /* =================== 10. SEATED CALF RAISE =================== */
    case 'seatcalf-stretch':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="74" y="122" width="52" height="10" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="148" y="158" width="38" height="18" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="138" y="102" width="28" height="11" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <line x1="98" y1="118" x2="98" y2="68" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="98" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="98" y1="118" x2="152" y2="118" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" />
          <polyline points="152,118 152,158 134,166" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="186" y1="126" x2="186" y2="158" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="194" y="144" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">heel drop</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">90° knees • soleus stretch</text>
        </svg>
      );
    case 'seatcalf-top':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="74" y="122" width="52" height="10" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="148" y="158" width="38" height="18" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="138" y="88" width="28" height="11" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <line x1="98" y1="118" x2="98" y2="68" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="98" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="98" y1="118" x2="152" y2="104" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" />
          <polyline points="152,104 152,158 134,142" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="186" y1="138" x2="186" y2="100" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="194" y="120" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">drive pad</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">pause 1s at peak contraction</text>
        </svg>
      );
    case 'seatcalf-lower':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="74" y="122" width="52" height="10" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="148" y="158" width="38" height="18" fill="#e2e8f0" stroke="#475569" strokeWidth="1.4" />
          <rect x="138" y="100" width="28" height="11" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <line x1="98" y1="118" x2="98" y2="68" stroke="#0f172a" strokeWidth="7" strokeLinecap="round" />
          <circle cx="98" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="98" y1="118" x2="152" y2="116" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" />
          <polyline points="152,116 152,158 134,164" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="186" y1="110" x2="186" y2="148" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="194" y="132" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">smooth descent into deep pause</text>
        </svg>
      );

    /* =================== 11. DUMBBELL BICEP CURL =================== */
    case 'bicepcurl-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="120" y1="78" x2="114" y2="110" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="114" y1="110" x2="110" y2="142" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="160" y1="78" x2="166" y2="110" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="166" y1="110" x2="170" y2="142" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="99" y="140" width="22" height="8" rx="2" fill="#0f172a" />
          <rect x="159" y="140" width="22" height="8" rx="2" fill="#0f172a" />
          <path d="M 94 134 Q 80 112 92 90" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">palms up • elbows pinned at ribs</text>
        </svg>
      );
    case 'bicepcurl-mid':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="28" x2="140" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="138" y1="174" x2="142" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="78" x2="140" y2="114" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="140" y1="114" x2="178" y2="114" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="114" r="4" fill="#7c3aed" />
          <rect x="174" y="102" width="12" height="24" rx="3" fill="#0f172a" />
          <path d="M 186 102 Q 186 78 166 74" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="192" y="96" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">90° bend</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">zero torso swing • straight wrist</text>
        </svg>
      );
    case 'bicepcurl-top':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="138" y1="174" x2="142" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="78" x2="140" y2="114" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="140" y1="114" x2="160" y2="78" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <rect x="152" y="68" width="22" height="10" rx="2.5" fill="#0f172a" />
          <line x1="196" y1="78" x2="196" y2="122" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="204" y="102" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">pause 1s squeeze at top</text>
        </svg>
      );

    /* =================== 12. HAMMER CURL =================== */
    case 'hammer-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="120" y1="78" x2="114" y2="110" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="114" y1="110" x2="112" y2="142" stroke="#d97706" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="160" y1="78" x2="166" y2="110" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="166" y1="110" x2="168" y2="142" stroke="#d97706" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="107" y="132" width="10" height="22" rx="2.5" fill="#0f172a" />
          <rect x="163" y="132" width="10" height="22" rx="2.5" fill="#0f172a" />
          <text x="190" y="142" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">palms in</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">neutral handshake grip</text>
        </svg>
      );
    case 'hammer-mid':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="138" y1="174" x2="142" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="78" x2="140" y2="114" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="140" y1="114" x2="178" y2="110" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
          <rect x="174" y="96" width="11" height="28" rx="2.5" fill="#0f172a" />
          <path d="M 190 100 Q 188 78 166 72" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="196" y="90" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">thumbs up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">vertical hammer path</text>
        </svg>
      );
    case 'hammer-top':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="138" y1="174" x2="142" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="78" x2="140" y2="114" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="140" y1="114" x2="162" y2="80" stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
          <rect x="157" y="66" width="11" height="26" rx="2.5" fill="#0f172a" />
          <line x1="196" y1="78" x2="196" y2="122" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="204" y="102" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">no wrist twist • pause 1s</text>
        </svg>
      );

    /* =================== 13. CABLE TRICEP PUSHDOWN =================== */
    case 'pushdown-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="196" y1="14" x2="196" y2="176" stroke="#64748b" strokeWidth="3" />
          <line x1="196" y1="16" x2="162" y2="96" stroke="#64748b" strokeWidth="1.4" />
          <line x1="126" y1="174" x2="132" y2="120" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="132" y1="120" x2="136" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="136" y1="76" x2="134" y2="108" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="134" y1="108" x2="164" y2="96" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="174" y1="104" x2="174" y2="142" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="18" y="106" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">elbows pinned</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">start near 90° bend</text>
        </svg>
      );
    case 'pushdown-press':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="196" y1="14" x2="196" y2="176" stroke="#64748b" strokeWidth="3" />
          <line x1="196" y1="16" x2="148" y2="136" stroke="#64748b" strokeWidth="1.4" />
          <line x1="126" y1="174" x2="132" y2="120" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="132" y1="120" x2="136" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="136" y1="76" x2="134" y2="108" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="134" y1="108" x2="148" y2="136" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <text x="26" y="128" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">1s squeeze</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">full lockout • quiet shoulders</text>
        </svg>
      );
    case 'pushdown-return':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="196" y1="14" x2="196" y2="176" stroke="#64748b" strokeWidth="3" />
          <line x1="196" y1="16" x2="162" y2="96" stroke="#64748b" strokeWidth="1.4" />
          <line x1="126" y1="174" x2="132" y2="120" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="132" y1="120" x2="136" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="136" y1="76" x2="134" y2="108" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="134" y1="108" x2="164" y2="96" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="174" y1="136" x2="174" y2="100" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="36" y="106" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">2s return</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">keep constant cable tension</text>
        </svg>
      );

    /* =================== 14. OVERHEAD DUMBBELL TRICEP EXTENSION =================== */
    case 'ohtricep-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="14" x2="140" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="138" y1="174" x2="140" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="144" cy="58" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="138" y1="76" x2="136" y2="28" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <rect x="128" y="16" width="16" height="18" rx="3" fill="#0f172a" />
          <text x="166" y="34" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">ribs down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">cup top plate • straight overhead</text>
        </svg>
      );
    case 'ohtricep-stretch':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="138" y1="174" x2="140" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="144" cy="58" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <polyline points="138,76 138,38 112,68" fill="none" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="104" y="64" width="16" height="20" rx="3" fill="#0f172a" />
          <line x1="88" y1="42" x2="88" y2="78" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="24" y="60" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">deep stretch</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">elbows vertical • pause 1s</text>
        </svg>
      );
    case 'ohtricep-press':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="138" y1="174" x2="140" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="144" cy="58" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="138" y1="76" x2="136" y2="28" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <rect x="128" y="16" width="16" height="18" rx="3" fill="#0f172a" />
          <line x1="100" y1="74" x2="100" y2="32" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="40" y="54" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">extend</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale • zero lower-back arch</text>
        </svg>
      );

    /* =================== 15. DEAD HANG =================== */
    case 'deadhang-grip':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="56" y1="28" x2="224" y2="28" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <rect x="108" y="156" width="64" height="20" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="86" x2="140" y2="124" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="132" y1="124" x2="128" y2="156" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="148" y1="124" x2="152" y2="156" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="72" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="120" y1="86" x2="112" y2="28" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          <line x1="160" y1="86" x2="168" y2="28" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">use step • wrap thumbs full</text>
        </svg>
      );
    case 'deadhang-hang':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="56" y1="28" x2="224" y2="28" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="86" x2="140" y2="126" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="132" y1="126" x2="132" y2="164" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="148" y1="126" x2="148" y2="164" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="72" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="120" y1="86" x2="114" y2="28" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          <line x1="160" y1="86" x2="166" y2="28" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          <line x1="196" y1="68" x2="196" y2="118" stroke="#0d9488" strokeWidth="2" strokeDasharray="3 3" markerEnd={m} />
          <text x="204" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">20–40s</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">calm breaths • minimal swing</text>
        </svg>
      );
    case 'deadhang-release':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="56" y1="28" x2="224" y2="28" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <rect x="108" y="156" width="64" height="20" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="86" x2="140" y2="124" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="132" y1="124" x2="128" y2="156" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="148" y1="124" x2="152" y2="156" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="72" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="120" y1="86" x2="112" y2="44" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="160" y1="86" x2="168" y2="44" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">plant feet before releasing bar</text>
        </svg>
      );

    /* =================== 16. DUMBBELL WRIST CURL =================== */
    case 'wristcurl-stretch':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="46" y="114" width="132" height="14" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="68" y1="128" x2="68" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="128" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="70" y1="106" x2="176" y2="106" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="176" y1="106" x2="206" y2="128" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="212" cy="134" r="9" fill="#0f172a" />
          <line x1="230" y1="126" x2="230" y2="92" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="200" y="78" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">curl up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">forearm flat • wrist over edge</text>
        </svg>
      );
    case 'wristcurl-curl':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="46" y="114" width="132" height="14" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="68" y1="128" x2="68" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="128" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="70" y1="106" x2="176" y2="106" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="176" y1="106" x2="204" y2="82" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="208" cy="76" r="9" fill="#0f172a" />
          <path d="M 188 106 A 18 18 0 0 0 184 94" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <text x="150" y="62" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s squeeze</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">elbows glued • wrist moves only</text>
        </svg>
      );
    case 'wristcurl-lower':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="46" y="114" width="132" height="14" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="68" y1="128" x2="68" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="128" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="70" y1="106" x2="176" y2="106" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="176" y1="106" x2="206" y2="124" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="212" cy="130" r="9" fill="#0f172a" />
          <line x1="230" y1="88" x2="230" y2="126" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="196" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">2s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">smooth stretch • zero bounce</text>
        </svg>
      );

    /* =================== 17. PLANK =================== */
    case 'plank-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="56" y1="152" x2="220" y2="122" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="60" y1="160" x2="126" y2="144" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="126" y1="144" x2="194" y2="132" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <polyline points="194,132 194,164 218,164" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="218" cy="126" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <text x="150" y="96" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">elbows under</text>
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">forearms parallel • toes set</text>
        </svg>
      );
    case 'plank-hold':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="56" y1="152" x2="220" y2="122" stroke="#64748b" strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1="60" y1="160" x2="126" y2="144" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="126" y1="144" x2="194" y2="132" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <polyline points="194,132 194,164 218,164" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="218" cy="126" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="112" x2="140" y2="134" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="96" y="102" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">ribs down</text>
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">glutes &amp; quads tight • 180° line</text>
        </svg>
      );
    case 'plank-cue':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="60" y1="160" x2="126" y2="144" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="126" y1="144" x2="194" y2="132" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <polyline points="194,132 194,164 218,164" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="218" cy="126" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <text x="112" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">30–45s hold</text>
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">steady breaths • stop if hips sag</text>
        </svg>
      );

    /* =================== 18. BIRD-DOG =================== */
    case 'birddog-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="88" y1="104" x2="188" y2="104" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="98" y1="112" x2="178" y2="112" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="196" cy="108" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="172" y1="116" x2="172" y2="166" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <polyline points="104,116 104,164 80,164" fill="none" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="88" y="88" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">neutral tabletop</text>
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">wrists under shoulders • knees under hips</text>
        </svg>
      );
    case 'birddog-reach':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="36" y1="112" x2="242" y2="112" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="98" y1="112" x2="178" y2="112" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="196" cy="108" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="172" y1="116" x2="172" y2="166" stroke="#94a3b8" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="174" y1="112" x2="236" y2="108" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <polyline points="104,116 104,164 82,164" fill="none" stroke="#94a3b8" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="98" y1="112" x2="36" y2="112" stroke="#d97706" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="78" y1="90" x2="38" y2="90" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <line x1="200" y1="90" x2="240" y2="90" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="114" y="84" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s hold</text>
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">push heel back • square hips</text>
        </svg>
      );
    case 'birddog-return':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="98" y1="112" x2="178" y2="112" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="196" cy="108" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="172" y1="116" x2="172" y2="166" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <polyline points="104,116 104,164 80,164" fill="none" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="56" y1="128" x2="92" y2="146" stroke="#0d9488" strokeWidth="2" strokeDasharray="3 3" markerEnd={m} />
          <text x="24" y="188" fontFamily="monospace" fontSize="9" fill="#64748b">lower softly • switch sides</text>
        </svg>
      );

    /* =================== 19. 45° BACK EXTENSION =================== */
    case 'backext-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* 45 deg Roman chair frame */}
          <line x1="76" y1="174" x2="146" y2="96" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <rect x="128" y="88" width="26" height="10" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <line x1="88" y1="162" x2="140" y2="100" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="140" y1="100" x2="188" y2="54" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="200" cy="42" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <text x="28" y="84" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">pad below hip</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">heels locked • straight diagonal</text>
        </svg>
      );
    case 'backext-hinge':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="76" y1="174" x2="146" y2="96" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <rect x="128" y="88" width="26" height="10" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <line x1="88" y1="162" x2="140" y2="100" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="140" y1="100" x2="184" y2="146" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="196" cy="156" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M 192 84 Q 214 104 202 128" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="206" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hinge at hips • neutral neck</text>
        </svg>
      );
    case 'backext-top':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="76" y1="174" x2="146" y2="96" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <rect x="128" y="88" width="26" height="10" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <line x1="82" y1="168" x2="210" y2="34" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="88" y1="162" x2="140" y2="100" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="140" y1="100" x2="188" y2="54" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="200" cy="42" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M 206 122 Q 218 98 206 74" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="24" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">stop neutral</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">glutes tight • no hyperextension</text>
        </svg>
      );

    /* =================== 20. GLUTE BRIDGE =================== */
    case 'bridge-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="164" x2="260" y2="164" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="78" y1="156" x2="152" y2="156" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <circle cx="62" cy="150" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <polyline points="152,156 184,112 206,162" fill="none" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="152" y1="138" x2="152" y2="96" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="116" y="88" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">drive heels</text>
          <text x="24" y="186" fontFamily="monospace" fontSize="9" fill="#64748b">heels under knees • ribs down</text>
        </svg>
      );
    case 'bridge-lift':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="164" x2="260" y2="164" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="78" y1="156" x2="196" y2="106" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="62" cy="150" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="78" y1="156" x2="148" y2="128" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <line x1="148" y1="128" x2="196" y2="108" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="196" y1="108" x2="200" y2="162" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <text x="122" y="84" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">straight line</text>
          <text x="24" y="186" fontFamily="monospace" fontSize="9" fill="#64748b">squeeze glutes 2s • zero back arch</text>
        </svg>
      );
    case 'bridge-lower':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="164" x2="260" y2="164" stroke="#94a3b8" strokeWidth="2.5" />
          <circle cx="62" cy="150" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="78" y1="156" x2="152" y2="156" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <polyline points="152,156 184,112 206,162" fill="none" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="140" y1="100" x2="140" y2="142" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="92" y="92" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">2s lower</text>
          <text x="24" y="186" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • controlled tap down</text>
        </svg>
      );

    /* =================== 21. BARBELL HIP THRUST =================== */
    case 'hipthrust-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="44" y="114" width="46" height="62" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <circle cx="88" cy="96" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="94" y1="114" x2="154" y2="154" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <polyline points="154,154 188,112 206,174" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="152" cy="148" r="8" fill="#0f172a" /><circle cx="152" cy="148" r="2.5" fill="#fff" />
          <line x1="154" y1="132" x2="154" y2="96" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">scapulae on bench • padded bar</text>
        </svg>
      );
    case 'hipthrust-top':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="44" y="114" width="46" height="62" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="88" y1="112" x2="206" y2="112" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="86" cy="92" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="90" y1="114" x2="156" y2="114" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <line x1="156" y1="114" x2="206" y2="114" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="206" y1="114" x2="206" y2="174" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <circle cx="154" cy="108" r="8" fill="#0f172a" /><circle cx="154" cy="108" r="2.5" fill="#fff" />
          <text x="150" y="88" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">90° vertical shins</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">chin tucked • 1s glute lockout</text>
        </svg>
      );
    case 'hipthrust-lower':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="44" y="114" width="46" height="62" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <circle cx="88" cy="96" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="94" y1="114" x2="154" y2="150" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <polyline points="154,150 188,112 206,174" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="152" cy="144" r="8" fill="#0f172a" /><circle cx="152" cy="144" r="2.5" fill="#fff" />
          <line x1="150" y1="92" x2="150" y2="128" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="116" y="84" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">2s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">ribs + pelvis hinge as 1 unit</text>
        </svg>
      );

    /* =================== 22. DUMBBELL REVERSE LUNGE =================== */
    case 'revlunge-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="138" y1="174" x2="140" y2="122" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="54" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="78" x2="140" y2="124" stroke="#64748b" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="132" y="122" width="16" height="8" rx="2" fill="#0f172a" />
          <line x1="112" y1="158" x2="72" y2="158" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="36" y="146" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">step back</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hip-width stance • railroad tracks</text>
        </svg>
      );
    case 'revlunge-bottom':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Front lead leg (red) */}
          <polyline points="136,122 178,122 178,174" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Back trailing leg */}
          <polyline points="136,122 110,168 74,168" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="136" y1="122" x2="144" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="148" cy="54" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="142" y1="78" x2="142" y2="128" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="134" y="126" width="16" height="8" rx="2" fill="#0f172a" />
          <text x="192" y="124" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">90°/90°</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">back knee hovers ~1 in • heel flat</text>
        </svg>
      );
    case 'revlunge-drive':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="138" y1="174" x2="140" y2="122" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="140" cy="54" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="140" y1="78" x2="140" y2="124" stroke="#64748b" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="132" y="122" width="16" height="8" rx="2" fill="#0f172a" />
          <line x1="178" y1="136" x2="178" y2="86" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="186" y="114" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">drive front</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale pushing front heel flat</text>
        </svg>
      );

    /* =================== 23. DUMBBELL ROMANIAN DEADLIFT =================== */
    case 'rdl-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="136" y1="174" x2="140" y2="120" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="120" x2="140" y2="70" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="142" cy="50" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="142" y1="74" x2="152" y2="124" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="144" y="122" width="16" height="8" rx="2" fill="#0f172a" />
          <line x1="120" y1="120" x2="80" y2="120" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="28" y="110" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">hips back</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">soft knees • lats tight</text>
        </svg>
      );
    case 'rdl-hinge':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="142" y1="174" x2="132" y2="128" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="132" y1="128" x2="108" y2="96" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          {/* Flat hinged spine */}
          <line x1="108" y1="96" x2="178" y2="78" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="94" y1="92" x2="194" y2="66" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="194" cy="72" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Weights brushing close to shins */}
          <line x1="168" y1="84" x2="160" y2="142" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <rect x="152" y="140" width="18" height="8" rx="2" fill="#0f172a" />
          <text x="26" y="72" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">flat spine</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">weights shave shins • 1s stretch</text>
        </svg>
      );
    case 'rdl-stand':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="136" y1="174" x2="140" y2="120" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="120" x2="140" y2="70" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="142" cy="50" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="142" y1="74" x2="152" y2="124" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="144" y="122" width="16" height="8" rx="2" fill="#0f172a" />
          <line x1="100" y1="120" x2="130" y2="120" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="26" y="110" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">hips forward</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">glute squeeze • stop vertical</text>
        </svg>
      );

    /* =================== 24. LYING LEG CURL =================== */
    case 'legcurl-setup':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="54" y="122" width="144" height="12" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Prone body */}
          <line x1="78" y1="114" x2="178" y2="114" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="64" cy="108" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="178" y1="114" x2="238" y2="122" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <circle cx="232" cy="112" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <path d="M 244 108 Q 248 76 218 58" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">knees by pivot • hips flat down</text>
        </svg>
      );
    case 'legcurl-curl':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="54" y="122" width="144" height="12" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="78" y1="114" x2="178" y2="114" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="64" cy="108" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <polyline points="178,114 198,114 176,62" fill="none" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="170" cy="64" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <text x="196" y="64" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s squeeze</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hips glued to bench • curl high</text>
        </svg>
      );
    case 'legcurl-lower':
      return (
        <svg className={svgClassName} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="54" y="122" width="144" height="12" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="78" y1="114" x2="178" y2="114" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="64" cy="108" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="178" y1="114" x2="236" y2="118" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <circle cx="230" cy="108" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <path d="M 218 58 Q 248 76 244 108" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="174" y="54" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">don’t slam stack at bottom</text>
        </svg>
      );
    default:
      if (isWave3VectorPoseKey(poseKey)) {
        return renderWave3VectorPose(poseKey, svgClassName, arrowDef, m);
      }
      return renderWave2VectorPose(poseKey, svgClassName, arrowDef, m);
  }
}
