import type { ReactNode } from 'react';
import type { Wave2VectorPoseKey } from '../../types/exercise';

export function renderWave2VectorPose(
  poseKey: Wave2VectorPoseKey,
  className: string,
  arrowDef: ReactNode,
  m: string,
): ReactNode {
  switch (poseKey) {
    /* =================== 25. INCLINE DUMBBELL PRESS =================== */
    case 'inclpress-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* 30–45° incline bench */}
          <line x1="72" y1="108" x2="140" y2="152" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="124" x2="94" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="152" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          {/* Body */}
          <polyline points="146,140 194,132 208,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="144" y1="140" x2="90" y2="100" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="78" cy="83" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Vertical dashed guide & extended arm */}
          <line x1="104" y1="30" x2="104" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="104" y1="106" x2="104" y2="52" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <rect x="92" y="46" width="24" height="9" rx="2.5" fill="#0f172a" />
          <line x1="134" y1="54" x2="134" y2="96" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="142" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">lower slow</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">30°–45° bench • feet planted flat</text>
        </svg>
      );
    case 'inclpress-bottom':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="124" x2="94" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="152" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          {/* Angle guide for incline bench */}
          <line x1="68" y1="152" x2="140" y2="152" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M 110 152 A 30 30 0 0 1 116 136" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <text x="26" y="146" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">30–45°</text>
          {/* Body */}
          <polyline points="146,140 194,132 208,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="144" y1="140" x2="90" y2="100" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="78" cy="83" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Bent arm at chest depth */}
          <polyline points="104,106 122,126 124,90" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="112" y="84" width="24" height="9" rx="2.5" fill="#0f172a" />
          <circle cx="122" cy="126" r="3.5" fill="#7c3aed" />
          <text x="142" y="88" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">~45° tuck</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">upper chest stretch • pause 1s</text>
        </svg>
      );
    case 'inclpress-press':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="124" x2="94" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="152" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          <polyline points="146,140 194,132 208,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="144" y1="140" x2="90" y2="100" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="78" cy="83" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="104" y1="106" x2="106" y2="50" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <rect x="94" y="44" width="24" height="9" rx="2.5" fill="#0f172a" />
          <line x1="136" y1="98" x2="136" y2="54" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="144" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">press up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale • don’t clang weights</text>
        </svg>
      );

    /* =================== 26. SCAPULAR PUSH-UP =================== */
    case 'scappush-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="48" y1="154" x2="218" y2="82" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1="54" y1="162" x2="118" y2="134" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="118" y1="134" x2="188" y2="100" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="158" y1="114" x2="188" y2="100" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <line x1="184" y1="104" x2="188" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="208" cy="88" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="184" cy="102" r="4.5" fill="#dc2626" />
          <text x="196" y="138" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">locked elbows</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">high plank • ribs &amp; glutes braced</text>
        </svg>
      );
    case 'scappush-retract':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          {/* Neutral shoulder baseline */}
          <line x1="120" y1="102" x2="200" y2="102" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="54" y1="162" x2="118" y2="136" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="118" y1="136" x2="186" y2="114" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="158" y1="124" x2="186" y2="114" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          {/* Straight arm remains locked */}
          <line x1="184" y1="114" x2="188" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="208" cy="100" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="164" y1="62" x2="164" y2="98" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="58" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">sink chest</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">blades pinch • elbows stay locked</text>
        </svg>
      );
    case 'scappush-protract':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2" />
          <line x1="120" y1="102" x2="200" y2="102" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="54" y1="162" x2="118" y2="134" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="118" y1="134" x2="156" y2="110" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          {/* Slightly dome/rounded upper back pushing away */}
          <path d="M 152 112 Q 174 86 190 92" fill="none" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <line x1="184" y1="94" x2="188" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="212" cy="88" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="164" y1="88" x2="164" y2="50" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="64" y="68" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">push away</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">blades spread • hold 1–2s</text>
        </svg>
      );

    /* =================== 27. DUMBBELL SHRUG =================== */
    case 'shrug-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="88" y1="82" x2="192" y2="82" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="78" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          {/* Upper traps */}
          <line x1="133" y1="68" x2="112" y2="82" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="147" y1="68" x2="168" y2="82" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="140" cy="52" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Straight arms + dumbbells */}
          <line x1="112" y1="82" x2="110" y2="132" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="168" y1="82" x2="170" y2="132" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="100" y="130" width="20" height="9" rx="2.5" fill="#0f172a" />
          <rect x="160" y="130" width="20" height="9" rx="2.5" fill="#0f172a" />
          <line x1="84" y1="100" x2="84" y2="62" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <line x1="196" y1="100" x2="196" y2="62" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="206" y="84" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">up only</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">tall posture • arms hang straight</text>
        </svg>
      );
    case 'shrug-top':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="88" y1="82" x2="192" y2="82" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="74" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          {/* Elevated upper traps */}
          <line x1="133" y1="60" x2="112" y2="64" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="147" y1="60" x2="168" y2="64" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <circle cx="140" cy="52" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="112" y1="64" x2="110" y2="114" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="168" y1="64" x2="170" y2="114" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="100" y="112" width="20" height="9" rx="2.5" fill="#0f172a" />
          <rect x="160" y="112" width="20" height="9" rx="2.5" fill="#0f172a" />
          <circle cx="112" cy="64" r="3.5" fill="#7c3aed" />
          <circle cx="168" cy="64" r="3.5" fill="#7c3aed" />
          <text x="182" y="54" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1–2s squeeze</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">shrug straight up • zero rolling</text>
        </svg>
      );
    case 'shrug-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="88" y1="82" x2="192" y2="82" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="78" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <line x1="133" y1="68" x2="112" y2="82" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="147" y1="68" x2="168" y2="82" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="140" cy="52" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="112" y1="82" x2="110" y2="132" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="168" y1="82" x2="170" y2="132" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="100" y="130" width="20" height="9" rx="2.5" fill="#0f172a" />
          <rect x="160" y="130" width="20" height="9" rx="2.5" fill="#0f172a" />
          <line x1="84" y1="62" x2="84" y2="100" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <line x1="196" y1="62" x2="196" y2="100" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="206" y="84" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">full trap stretch • no bounce</text>
        </svg>
      );

    /* =================== 28. CABLE FACE PULL =================== */
    case 'facepull-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Cable stack upright + eye-level pulley */}
          <line x1="36" y1="28" x2="36" y2="176" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <circle cx="43" cy="68" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <line x1="49" y1="68" x2="210" y2="68" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Cable + rope */}
          <line x1="49" y1="68" x2="118" y2="74" stroke="#64748b" strokeWidth="1.8" />
          <polyline points="118,66 112,74 118,82" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Standing body staggered stance */}
          <line x1="158" y1="174" x2="174" y2="118" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="196" y1="174" x2="174" y2="118" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="174" y1="118" x2="176" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="175" y1="92" x2="176" y2="74" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="172" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Straight extended arm */}
          <line x1="176" y1="76" x2="118" y2="74" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="110" y1="42" x2="152" y2="42" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="86" y="34" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">to forehead</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">eye-level pulley • arms extended</text>
        </svg>
      );
    case 'facepull-pull':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="36" y1="28" x2="36" y2="176" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <circle cx="43" cy="68" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <line x1="49" y1="68" x2="152" y2="66" stroke="#64748b" strokeWidth="1.8" />
          <polyline points="186,52 152,66 184,70" fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="158" y1="174" x2="174" y2="118" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="196" y1="174" x2="174" y2="118" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="174" y1="118" x2="176" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="175" y1="92" x2="176" y2="74" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="172" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* High elbow & external rotation finish */}
          <polyline points="176,76 212,72 188,50" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="212" cy="72" r="4" fill="#7c3aed" />
          <text x="192" y="42" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">high elbow</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">spread rope • squeeze blades 1s</text>
        </svg>
      );
    case 'facepull-return':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="36" y1="28" x2="36" y2="176" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <circle cx="43" cy="68" r="6" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <line x1="49" y1="68" x2="118" y2="74" stroke="#64748b" strokeWidth="1.8" />
          <polyline points="118,66 112,74 118,82" fill="none" stroke="#0f172a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="158" y1="174" x2="174" y2="118" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="196" y1="174" x2="174" y2="118" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="174" y1="118" x2="176" y2="74" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="175" y1="92" x2="176" y2="74" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="172" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="176" y1="76" x2="118" y2="74" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="154" y1="42" x2="112" y2="42" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="90" y="34" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s return</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">control stack • torso upright</text>
        </svg>
      );

    /* =================== 29. PRONE Y-RAISE (TOP-DOWN VIEW) =================== */
    case 'yraise-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          {/* Floor mat top-down */}
          <rect x="36" y="18" width="208" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Dashed Y guide rays */}
          <line x1="126" y1="78" x2="72" y2="24" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="154" y1="78" x2="208" y2="24" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Legs */}
          <line x1="130" y1="126" x2="126" y2="166" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="150" y1="126" x2="154" y2="166" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          {/* Torso + inverted lower-trap triangle */}
          <rect x="122" y="74" width="36" height="54" rx="10" fill="#0f172a" />
          <polygon points="126,80 154,80 140,114" fill="#dc2626" />
          {/* Head face-down */}
          <circle cx="140" cy="54" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Y-shape arms */}
          <line x1="125" y1="78" x2="84" y2="38" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="155" y1="78" x2="196" y2="38" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="82" cy="36" r="3.5" fill="#0f172a" />
          <circle cx="198" cy="36" r="3.5" fill="#0f172a" />
          <text x="174" y="88" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">45° Y</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">face down • thumbs pointed up</text>
        </svg>
      );
    case 'yraise-lift':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="36" y="18" width="208" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Arm floor shadow lines showing lift */}
          <line x1="125" y1="84" x2="84" y2="44" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <line x1="155" y1="84" x2="196" y2="44" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
          <line x1="130" y1="126" x2="126" y2="166" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="150" y1="126" x2="154" y2="166" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="122" y="74" width="36" height="54" rx="10" fill="#0f172a" />
          <polygon points="126,80 154,80 140,114" fill="#dc2626" />
          <circle cx="140" cy="54" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="125" y1="78" x2="84" y2="36" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="155" y1="78" x2="196" y2="36" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="82" cy="34" r="4" fill="#7c3aed" />
          <circle cx="198" cy="34" r="4" fill="#7c3aed" />
          <line x1="66" y1="62" x2="66" y2="34" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <line x1="214" y1="62" x2="214" y2="34" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="172" y="102" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">2s hold</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">blades down &amp; back • lift arms</text>
        </svg>
      );
    case 'yraise-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <rect x="36" y="18" width="208" height="156" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <line x1="130" y1="126" x2="126" y2="166" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="150" y1="126" x2="154" y2="166" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="122" y="74" width="36" height="54" rx="10" fill="#0f172a" />
          <polygon points="126,80 154,80 140,114" fill="#dc2626" />
          <circle cx="140" cy="54" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="125" y1="78" x2="84" y2="38" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="155" y1="78" x2="196" y2="38" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="82" cy="36" r="3.5" fill="#0f172a" />
          <circle cx="198" cy="36" r="3.5" fill="#0f172a" />
          <line x1="66" y1="36" x2="66" y2="66" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <line x1="214" y1="36" x2="214" y2="66" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="172" y="102" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">neck neutral • avoid arching</text>
        </svg>
      );

    /* =================== 30. DUMBBELL REAR DELT FLY =================== */
    case 'reardelt-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Dashed flat spine guide */}
          <line x1="116" y1="112" x2="206" y2="60" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Far hanging arm */}
          <line x1="184" y1="88" x2="180" y2="144" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="170" y="142" width="18" height="8" rx="2" fill="#94a3b8" />
          {/* Staggered legs & hinged torso */}
          <polyline points="126,120 132,148 124,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="126" y1="120" x2="188" y2="86" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <circle cx="206" cy="74" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Rear delt highlight */}
          <circle cx="186" cy="86" r="7" fill="#dc2626" />
          {/* Near hanging arm */}
          <line x1="188" y1="88" x2="192" y2="148" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="182" y="146" width="20" height="8" rx="2.5" fill="#0f172a" />
          <path d="M 168 144 Q 146 122 142 86" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="58" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">sweep wide</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hinged flat back • soft elbows</text>
        </svg>
      );
    case 'reardelt-open':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Far arm raised wide (drawn behind head) */}
          <line x1="184" y1="86" x2="238" y2="70" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="230" y="65" width="18" height="8" rx="2" fill="#94a3b8" />
          {/* Legs & hinged torso */}
          <polyline points="126,120 132,148 124,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="126" y1="120" x2="188" y2="86" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <circle cx="206" cy="74" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="186" cy="86" r="7.5" fill="#dc2626" />
          {/* Near arm raised wide out to side */}
          <line x1="186" y1="86" x2="118" y2="72" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="104" y="67" width="20" height="8" rx="2.5" fill="#0f172a" />
          <circle cx="152" cy="79" r="3.5" fill="#7c3aed" />
          <text x="104" y="54" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s squeeze</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">lead with elbows • torso still</text>
        </svg>
      );
    case 'reardelt-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="184" y1="88" x2="180" y2="144" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <rect x="170" y="142" width="18" height="8" rx="2" fill="#94a3b8" />
          <polyline points="126,120 132,148 124,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="126" y1="120" x2="188" y2="86" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <circle cx="206" cy="74" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="186" cy="86" r="7" fill="#dc2626" />
          <line x1="188" y1="88" x2="192" y2="148" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="182" y="146" width="20" height="8" rx="2.5" fill="#0f172a" />
          <path d="M 142 86 Q 146 122 168 144" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="64" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • avoid swinging hips</text>
        </svg>
      );

    /* =================== 31. PULL-UP (REAR VIEW) =================== */
    case 'pullup-hang':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Overhead pull-up bar */}
          <line x1="52" y1="34" x2="228" y2="34" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="38" x2="140" y2="170" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Legs hanging straight off floor */}
          <line x1="132" y1="130" x2="132" y2="164" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="148" y1="130" x2="148" y2="164" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          {/* Torso & primary lat wings */}
          <line x1="140" y1="90" x2="140" y2="130" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M 122 92 Q 126 112 136 126" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <path d="M 158 92 Q 154 112 144 126" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          {/* Wide overhand arms */}
          <line x1="120" y1="92" x2="98" y2="34" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="160" y1="92" x2="182" y2="34" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="98" cy="34" r="3.5" fill="#0f172a" />
          <circle cx="182" cy="34" r="3.5" fill="#0f172a" />
          {/* Head (rear) */}
          <circle cx="140" cy="74" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Pull-up direction arrow */}
          <line x1="202" y1="116" x2="202" y2="68" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="210" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">pull up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">full hang • pack blades down</text>
        </svg>
      );
    case 'pullup-top':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="52" y1="34" x2="228" y2="34" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="38" x2="140" y2="170" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Elevated legs */}
          <line x1="132" y1="88" x2="132" y2="130" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="148" y1="88" x2="148" y2="130" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          {/* Torso & contracted lats */}
          <line x1="140" y1="46" x2="140" y2="88" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M 122 50 Q 126 70 136 84" fill="none" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M 158 50 Q 154 70 144 84" fill="none" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          {/* Bent pulling arms with elbows tucked down */}
          <polyline points="120,48 102,74 98,34" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="160,48 178,74 182,34" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Head clears bar */}
          <circle cx="140" cy="18" r="9.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Top-hold cue */}
          <circle cx="102" cy="74" r="3.5" fill="#7c3aed" />
          <circle cx="178" cy="74" r="3.5" fill="#7c3aed" />
          <text x="192" y="66" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">chin over</text>
          <text x="192" y="80" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s pause</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">elbows to ribs • zero shrug</text>
        </svg>
      );
    case 'pullup-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="52" y1="34" x2="228" y2="34" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="38" x2="140" y2="170" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="132" y1="112" x2="132" y2="148" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="148" y1="112" x2="148" y2="148" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="140" y1="72" x2="140" y2="112" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M 122 76 Q 126 96 136 108" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <path d="M 158 76 Q 154 96 144 108" fill="none" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <polyline points="120,74 104,58 98,34" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="160,74 176,58 182,34" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="140" cy="56" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="202" y1="62" x2="202" y2="112" stroke="#0d9488" strokeWidth="2.4" strokeDasharray="3 3" markerEnd={m} />
          <text x="210" y="92" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • lower to full hang</text>
        </svg>
      );

    /* =================== 32. CABLE EXTERNAL ROTATION (TOP-DOWN) =================== */
    case 'extrot-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <text x="22" y="24" fontFamily="monospace" fontSize="8.5" fill="#64748b" fontWeight="700">TOP-DOWN VIEW</text>
          {/* Left cable stack & pulley */}
          <rect x="24" y="64" width="14" height="58" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.6" />
          <circle cx="43" cy="76" r="5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <text x="19" y="138" fontFamily="monospace" fontSize="8.5" fill="#64748b">cable</text>
          {/* Neutral elbow-rotation dashed guide arc */}
          <path d="M 164 76 A 42 42 0 0 1 232 82" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Cable line crossing in front of torso */}
          <line x1="48" y1="76" x2="170" y2="74" stroke="#64748b" strokeWidth="1.8" />
          {/* Shoulders / torso (top-down, facing up) */}
          <rect x="122" y="98" width="68" height="28" rx="14" fill="#0f172a" />
          {/* Posterior infraspinatus highlight on back-right shoulder */}
          <line x1="160" y1="122" x2="184" y2="122" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          {/* Rolled towel spacer between ribs & elbow */}
          <rect x="190" y="103" width="6" height="14" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
          {/* Upper arm + pinned elbow + forearm angled inward */}
          <line x1="186" y1="110" x2="200" y2="108" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="200" y1="108" x2="172" y2="74" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="170" cy="74" r="4" fill="#0f172a" />
          <circle cx="200" cy="108" r="3.5" fill="#7c3aed" />
          {/* Left resting arm */}
          <line x1="122" y1="112" x2="114" y2="120" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          {/* Head facing up with nose pointer */}
          <polygon points="152,93 156,86 160,93" fill="#0f172a" />
          <circle cx="156" cy="104" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Sweep arrow outward */}
          <path d="M 176 58 Q 204 46 228 60" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="166" y="42" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">rotate out</text>
          <text x="116" y="148" fontFamily="monospace" fontSize="8.5" fill="#dc2626" fontWeight="700">back (infraspinatus)</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">towel pinned at ribs • 90° elbow</text>
        </svg>
      );
    case 'extrot-open':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <text x="22" y="24" fontFamily="monospace" fontSize="8.5" fill="#64748b" fontWeight="700">TOP-DOWN VIEW</text>
          <rect x="24" y="64" width="14" height="58" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.6" />
          <circle cx="43" cy="76" r="5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <text x="19" y="138" fontFamily="monospace" fontSize="8.5" fill="#64748b">cable</text>
          {/* Dashed straight-ahead reference ray */}
          <line x1="200" y1="108" x2="200" y2="62" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Cable pulled outward horizontally across front */}
          <line x1="48" y1="76" x2="232" y2="78" stroke="#64748b" strokeWidth="1.8" />
          <rect x="122" y="98" width="68" height="28" rx="14" fill="#0f172a" />
          <line x1="160" y1="122" x2="184" y2="122" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <rect x="190" y="103" width="6" height="14" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
          <line x1="186" y1="110" x2="200" y2="108" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          {/* Externally rotated forearm ~50° outward */}
          <line x1="200" y1="108" x2="232" y2="78" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="232" cy="78" r="4" fill="#0f172a" />
          <circle cx="200" cy="108" r="3.5" fill="#7c3aed" />
          <path d="M 200 84 A 24 24 0 0 1 217 91" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <line x1="122" y1="112" x2="114" y2="120" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <polygon points="152,93 156,86 160,93" fill="#0f172a" />
          <circle cx="156" cy="104" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <text x="196" y="42" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">~45–60°</text>
          <text x="196" y="55" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s pause</text>
          <text x="116" y="148" fontFamily="monospace" fontSize="8.5" fill="#dc2626" fontWeight="700">back (infraspinatus)</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">elbow pinned • zero torso twist</text>
        </svg>
      );
    case 'extrot-return':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <text x="22" y="24" fontFamily="monospace" fontSize="8.5" fill="#64748b" fontWeight="700">TOP-DOWN VIEW</text>
          <rect x="24" y="64" width="14" height="58" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.6" />
          <circle cx="43" cy="76" r="5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <text x="19" y="138" fontFamily="monospace" fontSize="8.5" fill="#64748b">cable</text>
          <path d="M 164 76 A 42 42 0 0 1 232 82" fill="none" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="48" y1="76" x2="174" y2="74" stroke="#64748b" strokeWidth="1.8" />
          <rect x="122" y="98" width="68" height="28" rx="14" fill="#0f172a" />
          <line x1="160" y1="122" x2="184" y2="122" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <rect x="190" y="103" width="6" height="14" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.2" />
          <line x1="186" y1="110" x2="200" y2="108" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="200" y1="108" x2="174" y2="74" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx="174" cy="74" r="4" fill="#0f172a" />
          <circle cx="200" cy="108" r="3.5" fill="#7c3aed" />
          <line x1="122" y1="112" x2="114" y2="120" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <polygon points="152,93 156,86 160,93" fill="#0f172a" />
          <circle cx="156" cy="104" r="12" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M 228 60 Q 204 46 176 58" fill="none" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="166" y="42" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s return</text>
          <text x="116" y="148" fontFamily="monospace" fontSize="8.5" fill="#dc2626" fontWeight="700">back (infraspinatus)</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">slow control • keep cable taut</text>
        </svg>
      );

    /* =================== 33. DUMBBELL REVERSE WRIST CURL =================== */
    case 'revwrist-stretch':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Seated bench */}
          <rect x="30" y="128" width="54" height="10" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="40" y1="138" x2="40" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="74" y1="138" x2="74" y2="176" stroke="#475569" strokeWidth="3" />
          {/* Seated torso + head context */}
          <line x1="54" y1="124" x2="66" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="72" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Thigh & shin supporting forearm */}
          <polyline points="54,124 148,124 152,174" fill="none" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Upper arm to elbow pinned on thigh */}
          <line x1="68" y1="80" x2="90" y2="113" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          {/* Forearm resting flat palm-down; top wrist extensors in red */}
          <line x1="90" y1="114" x2="168" y2="114" stroke="#0f172a" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="96" y1="111" x2="164" y2="111" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          <line x1="168" y1="114" x2="228" y2="114" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Hand flexed downward (palm down over edge) */}
          <line x1="168" y1="114" x2="196" y2="134" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="201" cy="140" r="8" fill="#0f172a" />
          <line x1="224" y1="132" x2="224" y2="92" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="174" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">lift knuckles</text>
          <text x="98" y="100" fontFamily="monospace" fontSize="8.5" fill="#64748b" fontWeight="700">palm down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">forearm flat • wrist over knee</text>
        </svg>
      );
    case 'revwrist-lift':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="128" width="54" height="10" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="40" y1="138" x2="40" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="74" y1="138" x2="74" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="54" y1="124" x2="66" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="72" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <polyline points="54,124 148,124 152,174" fill="none" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="68" y1="80" x2="90" y2="113" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="114" x2="168" y2="114" stroke="#0f172a" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="96" y1="111" x2="164" y2="111" stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="168" y1="114" x2="228" y2="114" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Hand extended upward */}
          <line x1="168" y1="114" x2="196" y2="92" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="201" cy="87" r="8" fill="#0f172a" />
          <path d="M 188 114 A 20 20 0 0 0 183 102" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <text x="166" y="68" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s squeeze</text>
          <text x="98" y="100" fontFamily="monospace" fontSize="8.5" fill="#64748b" fontWeight="700">palm down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">elbows glued • extend wrist only</text>
        </svg>
      );
    case 'revwrist-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="128" width="54" height="10" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="40" y1="138" x2="40" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="74" y1="138" x2="74" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="54" y1="124" x2="66" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="72" cy="56" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <polyline points="54,124 148,124 152,174" fill="none" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="68" y1="80" x2="90" y2="113" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="114" x2="168" y2="114" stroke="#0f172a" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="96" y1="111" x2="164" y2="111" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
          <line x1="168" y1="114" x2="228" y2="114" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="168" y1="114" x2="196" y2="132" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="201" cy="138" r="8" fill="#0f172a" />
          <line x1="224" y1="90" x2="224" y2="132" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="184" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="98" y="100" fontFamily="monospace" fontSize="8.5" fill="#64748b" fontWeight="700">palm down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">smooth descent • light weight</text>
        </svg>
      );

    /* =================== 34. SIDE PLANK (FRONT VIEW) =================== */
    case 'sideplank-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Body resting sideways before lifting hips */}
          <line x1="56" y1="162" x2="126" y2="158" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="126" y1="158" x2="194" y2="132" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <polyline points="194,132 194,164 218,164" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="192" y1="128" x2="146" y2="146" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="216" cy="120" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="126" y1="146" x2="126" y2="104" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="68" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">lift hips</text>
          <text x="24" y="190" fontFamily="monospace" fontSize="9" fill="#64748b">elbow under shoulder • feet stacked</text>
        </svg>
      );
    case 'sideplank-hold':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Straight alignment line from ankles through hips to head */}
          <line x1="48" y1="162" x2="230" y2="106" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          {/* Stacked legs & primary oblique trunk */}
          <line x1="56" y1="162" x2="124" y2="140" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="124" y1="140" x2="192" y2="118" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
          {/* Support forearm directly beneath shoulder */}
          <polyline points="192,118 192,164 218,164" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Top arm extended straight upward */}
          <line x1="192" y1="116" x2="192" y2="62" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="216" cy="108" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="124" cy="140" r="4" fill="#7c3aed" />
          <text x="72" y="114" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">straight line</text>
          <text x="24" y="190" fontFamily="monospace" fontSize="9" fill="#64748b">hips high &amp; square • glutes braced</text>
        </svg>
      );
    case 'sideplank-cue':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="56" y1="162" x2="124" y2="140" stroke="#0f172a" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="124" y1="140" x2="192" y2="118" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
          <polyline points="192,118 192,164 218,164" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="192" y1="116" x2="192" y2="62" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="216" cy="108" r="11.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Vertical stack cue dot & 90° corner */}
          <circle cx="192" cy="118" r="4" fill="#7c3aed" />
          <path d="M 184 156 L 184 164 L 192 164" fill="none" stroke="#7c3aed" strokeWidth="1.6" />
          <text x="66" y="106" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">20–40s / side</text>
          <text x="24" y="190" fontFamily="monospace" fontSize="9" fill="#64748b">steady breaths • stop if hips sag</text>
        </svg>
      );

    /* =================== 35. HANGING KNEE RAISE (SIDE VIEW) =================== */
    case 'kneeraise-hang':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Overhead pull-up bar cross-section */}
          <line x1="140" y1="8" x2="140" y2="26" stroke="#64748b" strokeWidth="2" />
          <line x1="114" y1="26" x2="166" y2="26" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="32" x2="140" y2="172" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Extended arms + vertical torso */}
          <line x1="140" y1="74" x2="140" y2="26" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="140" y1="74" x2="140" y2="116" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          {/* Hip flexor primary highlight */}
          <line x1="140" y1="116" x2="144" y2="142" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <polyline points="144,142 140,166 152,166" fill="none" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="148" cy="60" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M 164 148 Q 192 132 184 96" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="192" y="120" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">raise knees</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">active hang • zero body swing</text>
        </svg>
      );
    case 'kneeraise-top':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="8" x2="140" y2="26" stroke="#64748b" strokeWidth="2" />
          <line x1="114" y1="26" x2="166" y2="26" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="90" y1="118" x2="220" y2="118" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="140" y1="74" x2="140" y2="26" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          {/* Slightly curled posterior pelvic tuck */}
          <path d="M 140 74 Q 134 102 146 118" fill="none" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          {/* Raised thigh (primary hip flexors) above parallel */}
          <line x1="146" y1="118" x2="190" y2="98" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <polyline points="190,98 190,136 202,136" fill="none" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="148" cy="60" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="148" cy="116" r="4" fill="#7c3aed" />
          <text x="190" y="72" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">tuck pelvis</text>
          <text x="190" y="85" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s pause</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale &amp; curl hips • stop swing</text>
        </svg>
      );
    case 'kneeraise-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="140" y1="8" x2="140" y2="26" stroke="#64748b" strokeWidth="2" />
          <line x1="114" y1="26" x2="166" y2="26" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="32" x2="140" y2="172" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="140" y1="74" x2="140" y2="26" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="140" y1="74" x2="140" y2="116" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="140" y1="116" x2="170" y2="136" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <polyline points="170,136 158,164 170,164" fill="none" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="148" cy="60" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M 190 100 Q 196 134 172 154" fill="none" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="198" y="128" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • lower slow with control</text>
        </svg>
      );

    /* =================== 36. BULGARIAN SPLIT SQUAT =================== */
    case 'bss-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Rear bench */}
          <rect x="34" y="124" width="44" height="9" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.6" />
          <line x1="42" y1="133" x2="42" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="70" y1="133" x2="70" y2="176" stroke="#475569" strokeWidth="3" />
          {/* Vertical torso guide */}
          <line x1="154" y1="30" x2="154" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Far/rear leg elevated on bench */}
          <polyline points="146,108 106,136 68,120" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Working front leg + red quad highlight */}
          <polyline points="146,108 168,142 186,174" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="146" y1="108" x2="168" y2="142" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          {/* Torso & head */}
          <line x1="146" y1="108" x2="154" y2="62" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <circle cx="158" cy="42" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Dumbbell hanging neutral at side */}
          <line x1="154" y1="66" x2="154" y2="114" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="144" y="112" width="20" height="9" rx="2.5" fill="#0f172a" />
          <line x1="204" y1="68" x2="204" y2="116" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="212" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">lower down</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">rear laces on bench • tripod front foot</text>
        </svg>
      );
    case 'bss-bottom':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="124" width="44" height="9" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.6" />
          <line x1="42" y1="133" x2="42" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="70" y1="133" x2="70" y2="176" stroke="#475569" strokeWidth="3" />
          {/* Vertical front shin guide */}
          <line x1="186" y1="118" x2="186" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Rear leg hovering just above floor */}
          <polyline points="140,134 110,162 68,120" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Front leg near 90° */}
          <polyline points="140,134 184,136 186,174" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="140" y1="134" x2="184" y2="136" stroke="#dc2626" strokeWidth="7.8" strokeLinecap="round" />
          {/* Slight ~10° forward lean torso & head */}
          <line x1="140" y1="134" x2="158" y2="88" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <circle cx="164" cy="68" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Dumbbell hanging down */}
          <line x1="158" y1="92" x2="158" y2="140" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="148" y="138" width="20" height="9" rx="2.5" fill="#0f172a" />
          {/* Cues */}
          <circle cx="184" cy="136" r="3.8" fill="#7c3aed" />
          <path d="M 176 136 L 176 144 L 185 144" fill="none" stroke="#7c3aed" strokeWidth="1.6" />
          <text x="196" y="140" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">~90°</text>
          <text x="58" y="106" fontFamily="monospace" fontSize="9" fill="#6d28d9" fontWeight="700">hover knee</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">front heel glued • pause 1s</text>
        </svg>
      );
    case 'bss-drive':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="124" width="44" height="9" rx="3" fill="#e2e8f0" stroke="#475569" strokeWidth="1.6" />
          <line x1="42" y1="133" x2="42" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="70" y1="133" x2="70" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="154" y1="30" x2="154" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <polyline points="146,108 106,136 68,120" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="146,108 168,142 186,174" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="146" y1="108" x2="168" y2="142" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="146" y1="108" x2="154" y2="62" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <circle cx="158" cy="42" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="154" y1="66" x2="154" y2="114" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <rect x="144" y="112" width="20" height="9" rx="2.5" fill="#0f172a" />
          <circle cx="186" cy="173" r="3.8" fill="#7c3aed" />
          <line x1="204" y1="118" x2="204" y2="66" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="212" y="92" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">drive up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">push through front foot • exhale</text>
        </svg>
      );

    /* =================== 37. LEG EXTENSION =================== */
    case 'legext-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Weight stack & machine frame */}
          <rect x="30" y="92" width="20" height="84" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="72" y1="68" x2="88" y2="128" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          <line x1="72" y1="68" x2="88" y2="128" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="88" y1="128" x2="148" y2="128" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          <line x1="88" y1="128" x2="148" y2="128" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="116" y1="132" x2="116" y2="176" stroke="#475569" strokeWidth="3.5" />
          <line x1="68" y1="176" x2="170" y2="176" stroke="#475569" strokeWidth="3" />
          {/* Side handle */}
          <line x1="106" y1="134" x2="132" y2="134" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          {/* Slightly reclined seated body */}
          <line x1="100" y1="118" x2="86" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="82" cy="52" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="90" y1="78" x2="116" y2="132" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          {/* Thigh with red quad highlight */}
          <line x1="100" y1="118" x2="150" y2="118" stroke="#0f172a" strokeWidth="6.8" strokeLinecap="round" />
          <line x1="106" y1="114" x2="146" y2="114" stroke="#dc2626" strokeWidth="5.2" strokeLinecap="round" />
          {/* Bent lower leg & ankle pad lever */}
          <line x1="150" y1="118" x2="144" y2="164" stroke="#0f172a" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="144" y1="164" x2="158" y2="164" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="150" y1="128" x2="152" y2="158" stroke="#475569" strokeWidth="3.2" />
          <circle cx="150" cy="128" r="4.8" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <circle cx="152" cy="158" r="5.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.6" />
          <path d="M 168 158 Q 204 148 214 118" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="216" y="138" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">extend</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">knee aligned to pivot • pad on shin</text>
        </svg>
      );
    case 'legext-top':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="92" width="20" height="84" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="72" y1="68" x2="88" y2="128" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          <line x1="72" y1="68" x2="88" y2="128" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="88" y1="128" x2="148" y2="128" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          <line x1="88" y1="128" x2="148" y2="128" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="116" y1="132" x2="116" y2="176" stroke="#475569" strokeWidth="3.5" />
          <line x1="68" y1="176" x2="170" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="106" y1="134" x2="132" y2="134" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          <line x1="150" y1="118" x2="232" y2="118" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="100" y1="118" x2="86" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="82" cy="52" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="90" y1="78" x2="116" y2="132" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="100" y1="118" x2="150" y2="118" stroke="#0f172a" strokeWidth="6.8" strokeLinecap="round" />
          <line x1="106" y1="114" x2="146" y2="114" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          {/* Extended leg + lever arm */}
          <line x1="150" y1="118" x2="206" y2="116" stroke="#0f172a" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="206" y1="116" x2="206" y2="104" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="150" y1="128" x2="198" y2="124" stroke="#475569" strokeWidth="3.2" />
          <circle cx="150" cy="128" r="4.8" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <circle cx="198" cy="124" r="5.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.6" />
          <circle cx="150" cy="118" r="3.6" fill="#7c3aed" />
          <text x="164" y="88" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s squeeze</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">smooth near-lockout • hips glued</text>
        </svg>
      );
    case 'legext-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="92" width="20" height="84" rx="2" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="72" y1="68" x2="88" y2="128" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          <line x1="72" y1="68" x2="88" y2="128" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="88" y1="128" x2="148" y2="128" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
          <line x1="88" y1="128" x2="148" y2="128" stroke="#e2e8f0" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="116" y1="132" x2="116" y2="176" stroke="#475569" strokeWidth="3.5" />
          <line x1="68" y1="176" x2="170" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="106" y1="134" x2="132" y2="134" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
          <line x1="100" y1="118" x2="86" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="82" cy="52" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="90" y1="78" x2="116" y2="132" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="100" y1="118" x2="150" y2="118" stroke="#0f172a" strokeWidth="6.8" strokeLinecap="round" />
          <line x1="106" y1="114" x2="146" y2="114" stroke="#dc2626" strokeWidth="5.2" strokeLinecap="round" />
          {/* Mid-lower leg & lever arm */}
          <line x1="150" y1="118" x2="184" y2="156" stroke="#0f172a" strokeWidth="5.4" strokeLinecap="round" />
          <line x1="184" y1="156" x2="195" y2="149" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="150" y1="128" x2="184" y2="148" stroke="#475569" strokeWidth="3.2" />
          <circle cx="150" cy="128" r="4.8" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
          <circle cx="184" cy="148" r="5.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.6" />
          <path d="M 216 116 Q 214 146 196 164" fill="none" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="196" y="102" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • don’t slam the stack</text>
        </svg>
      );

    /* =================== 38. SIDE-LYING HIP ABDUCTION =================== */
    case 'hipabd-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="152" y1="146" x2="246" y2="146" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Bent bottom leg resting on mat */}
          <polyline points="152,154 188,160 224,160" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Horizontal torso & head supported on bent lower arm */}
          <line x1="88" y1="148" x2="152" y2="148" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <polyline points="88,148 56,158 76,158" fill="none" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="94" y1="142" x2="138" y2="142" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="64" cy="142" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Top working leg + gluteus medius highlight */}
          <line x1="152" y1="146" x2="232" y2="146" stroke="#0f172a" strokeWidth="5.6" strokeLinecap="round" />
          <line x1="232" y1="146" x2="232" y2="134" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="144" y1="144" x2="170" y2="144" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="218" y1="130" x2="218" y2="92" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="174" y="84" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">lift ~35–45°</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">hips stacked vertically • toes forward</text>
        </svg>
      );
    case 'hipabd-lift':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="152" y1="146" x2="246" y2="146" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <polyline points="152,154 188,160 224,160" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="88" y1="148" x2="152" y2="148" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <polyline points="88,148 56,158 76,158" fill="none" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="94" y1="142" x2="138" y2="142" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="64" cy="142" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Lifted top leg ~35° */}
          <line x1="152" y1="146" x2="222" y2="96" stroke="#0f172a" strokeWidth="5.6" strokeLinecap="round" />
          <line x1="222" y1="96" x2="215" y2="86" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="144" y1="144" x2="172" y2="132" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <path d="M 192 146 A 40 40 0 0 0 185 123" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <circle cx="152" cy="146" r="3.6" fill="#7c3aed" />
          <text x="198" y="134" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">~35–45°</text>
          <text x="144" y="88" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s pause</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">lead with heel • no waist hike</text>
        </svg>
      );
    case 'hipabd-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="152" y1="146" x2="246" y2="146" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <polyline points="152,154 188,160 224,160" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="88" y1="148" x2="152" y2="148" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <polyline points="88,148 56,158 76,158" fill="none" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="94" y1="142" x2="138" y2="142" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <circle cx="64" cy="142" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="152" y1="146" x2="226" y2="118" stroke="#0f172a" strokeWidth="5.6" strokeLinecap="round" />
          <line x1="226" y1="118" x2="221" y2="107" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="144" y1="144" x2="170" y2="138" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <line x1="238" y1="92" x2="238" y2="134" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="184" y="84" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • keep hips square</text>
        </svg>
      );

    /* =================== 39. SIDE-LYING ADDUCTOR LIFT =================== */
    case 'hipadd-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="152" y1="160" x2="246" y2="160" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Top bent leg planted cleanly on floor for clearance */}
          <polyline points="152,144 176,112 188,162" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Torso & head */}
          <line x1="88" y1="148" x2="152" y2="148" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <polyline points="88,148 56,158 76,158" fill="none" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="94" y1="144" x2="124" y2="162" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <circle cx="64" cy="142" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Straight bottom working leg + red inner-thigh adductors */}
          <line x1="152" y1="156" x2="226" y2="158" stroke="#0f172a" strokeWidth="5.6" strokeLinecap="round" />
          <line x1="226" y1="158" x2="226" y2="146" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="154" y1="154" x2="192" y2="155" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="242" y1="150" x2="242" y2="112" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="192" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">lift bottom</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">top foot planted • bottom leg straight</text>
        </svg>
      );
    case 'hipadd-lift':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="152" y1="160" x2="246" y2="160" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <polyline points="152,144 176,112 188,162" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="88" y1="148" x2="152" y2="148" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <polyline points="88,148 56,158 76,158" fill="none" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="94" y1="144" x2="124" y2="162" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <circle cx="64" cy="142" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Lifted bottom leg */}
          <line x1="152" y1="156" x2="224" y2="126" stroke="#0f172a" strokeWidth="5.6" strokeLinecap="round" />
          <line x1="224" y1="126" x2="220" y2="115" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="154" y1="154" x2="192" y2="138" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <circle cx="152" cy="156" r="3.6" fill="#7c3aed" />
          <path d="M 240 160 L 240 126" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <line x1="236" y1="126" x2="244" y2="126" stroke="#7c3aed" strokeWidth="2" />
          <text x="196" y="96" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s hold</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">squeeze inner thigh • no hip roll</text>
        </svg>
      );
    case 'hipadd-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="168" x2="260" y2="168" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="152" y1="160" x2="246" y2="160" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <polyline points="152,144 176,112 188,162" fill="none" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="88" y1="148" x2="152" y2="148" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          <polyline points="88,148 56,158 76,158" fill="none" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="94" y1="144" x2="124" y2="162" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
          <circle cx="64" cy="142" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="152" y1="156" x2="226" y2="142" stroke="#0f172a" strokeWidth="5.6" strokeLinecap="round" />
          <line x1="226" y1="142" x2="224" y2="131" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="154" y1="154" x2="192" y2="147" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          <line x1="242" y1="114" x2="242" y2="152" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="196" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="192" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • keep hips perpendicular</text>
        </svg>
      );

    /* =================== 40. WALL TIBIALIS RAISE =================== */
    case 'tibraise-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Vertical wall */}
          <rect x="64" y="24" width="14" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
          {/* Body leaning upper back/glutes against wall */}
          <line x1="88" y1="114" x2="146" y2="174" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          {/* Primary tibialis anterior (front shin) highlight */}
          <line x1="120" y1="142" x2="144" y2="167" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          <line x1="146" y1="174" x2="176" y2="174" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="88" y1="114" x2="88" y2="66" stroke="#0f172a" strokeWidth="8.8" strokeLinecap="round" />
          <line x1="90" y1="72" x2="98" y2="112" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <circle cx="96" cy="44" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Wall-to-heel distance dashed line */}
          <line x1="78" y1="168" x2="144" y2="168" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="86" y="162" fontFamily="monospace" fontSize="8" fill="#64748b">6–12 in</text>
          <path d="M 184 170 Q 186 146 168 134" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="192" y="144" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">toes up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">back against wall • heels planted</text>
        </svg>
      );
    case 'tibraise-top':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="64" y="24" width="14" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
          <line x1="88" y1="114" x2="146" y2="174" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="120" y1="142" x2="144" y2="167" stroke="#dc2626" strokeWidth="7" strokeLinecap="round" />
          {/* Foot dorsiflexed cleanly upward */}
          <line x1="146" y1="174" x2="172" y2="152" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="88" y1="114" x2="88" y2="66" stroke="#0f172a" strokeWidth="8.8" strokeLinecap="round" />
          <line x1="90" y1="72" x2="98" y2="112" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <circle cx="96" cy="44" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="146" cy="174" r="3.6" fill="#7c3aed" />
          <path d="M 164 174 A 20 20 0 0 0 160 162" fill="none" stroke="#7c3aed" strokeWidth="1.9" />
          <text x="176" y="138" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s squeeze</text>
          <text x="84" y="158" fontFamily="monospace" fontSize="8.5" fill="#6d28d9">heels</text>
          <text x="84" y="168" fontFamily="monospace" fontSize="8.5" fill="#6d28d9">glued</text>
          <line x1="112" y1="168" x2="139" y2="173" stroke="#6d28d9" strokeWidth="1" strokeDasharray="2 2" />
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">knees straight • pull toes high</text>
        </svg>
      );
    case 'tibraise-lower':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="64" y="24" width="14" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
          <line x1="88" y1="114" x2="146" y2="174" stroke="#0f172a" strokeWidth="6" strokeLinecap="round" />
          <line x1="120" y1="142" x2="144" y2="167" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          <line x1="146" y1="174" x2="174" y2="164" stroke="#0f172a" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="88" y1="114" x2="88" y2="66" stroke="#0f172a" strokeWidth="8.8" strokeLinecap="round" />
          <line x1="90" y1="72" x2="98" y2="112" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <circle cx="96" cy="44" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M 182 140 Q 192 154 184 170" fill="none" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="194" y="148" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">3s lower</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • no foot slap on mat</text>
        </svg>
      );
    default: {
      const _exhaustive: never = poseKey;
      return _exhaustive;
    }
  }
}
