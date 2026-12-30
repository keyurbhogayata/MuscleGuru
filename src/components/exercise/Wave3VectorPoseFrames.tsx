import type { ReactNode } from 'react';
import type { VectorPoseKey, Wave3VectorPoseKey } from '../../types/exercise';

const WAVE3_POSE_KEYS: Record<Wave3VectorPoseKey, true> = {
  'catcow-neutral': true,
  'catcow-cat': true,
  'catcow-cow': true,
  'wgs-lunge': true,
  'wgs-elbow': true,
  'wgs-rotate': true,
  'bandpull-setup': true,
  'bandpull-pull': true,
  'bandpull-return': true,
  'bandpass-front': true,
  'bandpass-overhead': true,
  'bandpass-back': true,
  'doorchest-setup': true,
  'doorchest-lean': true,
  'doorchest-cue': true,
  'seatham-setup': true,
  'seatham-hinge': true,
  'seatham-cue': true,
  'jjack-start': true,
  'jjack-open': true,
  'jjack-land': true,
  'mclimber-plank': true,
  'mclimber-drive': true,
  'mclimber-switch': true,
  'downdog-table': true,
  'downdog-press': true,
  'downdog-align': true,
  'childpose-kneel': true,
  'childpose-reach': true,
  'childpose-breathe': true,
  'kbgoblet-setup': true,
  'kbgoblet-bottom': true,
  'kbgoblet-drive': true,
  'kbswing-hike': true,
  'kbswing-snap': true,
  'kbswing-float': true,
  'smithsq-setup': true,
  'smithsq-bottom': true,
  'smithsq-drive': true,
  'smithincl-setup': true,
  'smithincl-bottom': true,
  'smithincl-press': true,
};

export function isWave3VectorPoseKey(key: VectorPoseKey): key is Wave3VectorPoseKey {
  return Object.prototype.hasOwnProperty.call(WAVE3_POSE_KEYS, key);
}

export function renderWave3VectorPose(
  poseKey: Wave3VectorPoseKey,
  className: string,
  arrowDef: ReactNode,
  m: string,
): ReactNode {
  switch (poseKey) {
    /* =================== 39. CAT-COW =================== */
    case 'catcow-neutral':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="38" y="168" width="204" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="72" y1="108" x2="206" y2="108" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Shins, thighs & supporting arms */}
          <polyline points="54,165 92,165 92,108" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="186" y1="108" x2="186" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="186" y1="165" x2="198" y2="165" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          {/* Neutral spine */}
          <line x1="92" y1="108" x2="186" y2="108" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <circle cx="210" cy="102" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="92" cy="108" r="3.5" fill="#7c3aed" />
          <circle cx="186" cy="108" r="3.5" fill="#7c3aed" />
          <text x="110" y="86" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">tabletop</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">wrists under shoulders • neutral gaze</text>
        </svg>
      );
    case 'catcow-cat':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="38" y="168" width="204" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="78" y1="112" x2="202" y2="112" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <polyline points="54,165 92,165 92,112" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="186" y1="112" x2="186" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="186" y1="165" x2="198" y2="165" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          {/* Rounded spine arched upward */}
          <path d="M 92 112 Q 139 54 186 112" fill="none" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="204" cy="128" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="139" y1="74" x2="139" y2="38" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="150" y="52" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">round up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale • tuck tailbone &amp; chin</text>
        </svg>
      );
    case 'catcow-cow':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="38" y="168" width="204" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="78" y1="104" x2="202" y2="104" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <polyline points="54,165 92,165 92,104" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="186" y1="104" x2="186" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="186" y1="165" x2="198" y2="165" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          {/* Dipped spine curved downward */}
          <path d="M 92 104 Q 139 148 186 104" fill="none" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <line x1="186" y1="104" x2="202" y2="90" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="208" cy="84" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="139" y1="68" x2="139" y2="108" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="104" y="56" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">drop belly</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • lift chest &amp; tailbone</text>
        </svg>
      );

    /* =================== 40. WORLD'S GREATEST STRETCH =================== */
    case 'wgs-lunge':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="168" width="220" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Back leg long & straight */}
          <line x1="52" y1="158" x2="126" y2="124" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="48" y1="150" x2="54" y2="165" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          {/* Far hand planted */}
          <line x1="174" y1="92" x2="158" y2="165" stroke="#94a3b8" strokeWidth="4.4" strokeLinecap="round" />
          {/* Front leg bent */}
          <line x1="126" y1="124" x2="188" y2="120" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <polyline points="188,120 188,165 206,165" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Torso & head */}
          <line x1="126" y1="124" x2="176" y2="90" stroke="#0f172a" strokeWidth="8.2" strokeLinecap="round" />
          <circle cx="194" cy="74" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Near hand planted inside front foot */}
          <line x1="176" y1="92" x2="170" y2="165" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="158" y1="68" x2="158" y2="98" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="86" y="66" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">sink hips</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hands inside front foot • long leg</text>
        </svg>
      );
    case 'wgs-elbow':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="168" width="220" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="52" y1="158" x2="126" y2="130" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="48" y1="150" x2="54" y2="165" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="180" y1="116" x2="166" y2="165" stroke="#94a3b8" strokeWidth="4.4" strokeLinecap="round" />
          {/* Front leg */}
          <line x1="126" y1="130" x2="188" y2="122" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <polyline points="188,122 188,165 206,165" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Torso lowered */}
          <line x1="126" y1="130" x2="182" y2="114" stroke="#0f172a" strokeWidth="8.2" strokeLinecap="round" />
          <circle cx="200" cy="100" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Near elbow dropping inside ankle */}
          <polyline points="182,114 166,154 190,162" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="166" cy="154" r="3.8" fill="#7c3aed" />
          <line x1="146" y1="98" x2="146" y2="144" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="64" y="88" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">elbow drops</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">inhale • keep back knee lifted</text>
        </svg>
      );
    case 'wgs-rotate':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="168" width="220" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="52" y1="158" x2="126" y2="124" stroke="#94a3b8" strokeWidth="5.2" strokeLinecap="round" />
          <line x1="48" y1="150" x2="54" y2="165" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="176" y1="94" x2="168" y2="165" stroke="#94a3b8" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="126" y1="124" x2="188" y2="120" stroke="#dc2626" strokeWidth="7.5" strokeLinecap="round" />
          <polyline points="188,120 188,165 206,165" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Torso rotated open + T-spine accent */}
          <line x1="126" y1="124" x2="176" y2="94" stroke="#0f172a" strokeWidth="8.2" strokeLinecap="round" />
          <line x1="158" y1="104" x2="176" y2="94" stroke="#d97706" strokeWidth="7" strokeLinecap="round" />
          <circle cx="196" cy="80" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Reaching arm straight up */}
          <line x1="176" y1="94" x2="174" y2="34" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="174" cy="34" r="3.5" fill="#0f172a" />
          <path d="M 150 112 Q 140 66 164 42" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="64" y="56" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">open chest</text>
          <text x="190" y="44" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">follow hand</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale • rotate upper back only</text>
        </svg>
      );

    /* =================== 41. BAND PULL-APART =================== */
    case 'bandpull-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="118" y1="78" x2="162" y2="78" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="118" cy="78" r="5.2" fill="#dc2626" />
          <circle cx="162" cy="78" r="5.2" fill="#dc2626" />
          <circle cx="140" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Arms extended slightly in front holding resistance band */}
          <line x1="118" y1="78" x2="116" y2="92" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="162" y1="78" x2="164" y2="92" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M 104 92 L 116 92 Q 140 99 164 92 L 176 92" fill="none" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
          <circle cx="116" cy="92" r="4" fill="#0f172a" />
          <circle cx="164" cy="92" r="4" fill="#0f172a" />
          {/* Outward pull arrows */}
          <line x1="98" y1="92" x2="58" y2="92" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <line x1="182" y1="92" x2="222" y2="92" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="18" y="74" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">chest height</text>
          <text x="190" y="74" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">pull wide</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">shoulders down • ribs stacked</text>
        </svg>
      );
    case 'bandpull-pull':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="118" y1="78" x2="162" y2="78" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="118" cy="78" r="5.2" fill="#dc2626" />
          <circle cx="162" cy="78" r="5.2" fill="#dc2626" />
          <circle cx="140" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Arms open wide, band stretched taut across chest */}
          <line x1="118" y1="78" x2="58" y2="90" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="162" y1="78" x2="222" y2="90" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="46" y1="90" x2="234" y2="90" stroke="#d97706" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="58" cy="90" r="4" fill="#0f172a" />
          <circle cx="222" cy="90" r="4" fill="#0f172a" />
          <text x="20" y="66" fontFamily="monospace" fontSize="9.5" fill="#d97706" fontWeight="700">band to chest</text>
          <text x="188" y="66" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">1s squeeze</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">squeeze blades • soft elbows</text>
        </svg>
      );
    case 'bandpull-return':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="152" y1="174" x2="148" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="118" y1="78" x2="162" y2="78" stroke="#dc2626" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="118" cy="78" r="5.2" fill="#dc2626" />
          <circle cx="162" cy="78" r="5.2" fill="#dc2626" />
          <circle cx="140" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Arms returning midway keeping tension */}
          <line x1="118" y1="78" x2="106" y2="92" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="162" y1="78" x2="174" y2="92" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="94" y1="92" x2="186" y2="92" stroke="#d97706" strokeWidth="3.8" strokeLinecap="round" />
          <circle cx="106" cy="92" r="4" fill="#0f172a" />
          <circle cx="174" cy="92" r="4" fill="#0f172a" />
          <line x1="58" y1="92" x2="88" y2="92" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <line x1="222" y1="92" x2="192" y2="92" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="184" y="72" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">2s return</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">keep slight tension • no shrug</text>
        </svg>
      );

    /* =================== 42. BAND SHOULDER PASS-THROUGH =================== */
    case 'bandpass-front':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="134" y1="18" x2="134" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* 3/4 side stance facing right */}
          <line x1="128" y1="174" x2="132" y2="122" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="174" x2="136" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="134" y1="122" x2="134" y2="74" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          {/* Far arm holding band in front */}
          <line x1="124" y1="76" x2="162" y2="118" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="124" cy="76" r="4.8" fill="#dc2626" />
          <circle cx="144" cy="76" r="4.8" fill="#dc2626" />
          <circle cx="136" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Near arm & wide band */}
          <line x1="144" y1="76" x2="184" y2="122" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="154" y1="115" x2="192" y2="125" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
          <circle cx="162" cy="118" r="3.5" fill="#0f172a" />
          <circle cx="184" cy="122" r="3.5" fill="#0f172a" />
          <path d="M 196 106 A 70 70 0 0 0 156 26" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="194" y="54" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">lift wide</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">wide grip • elbows stay straight</text>
        </svg>
      );
    case 'bandpass-overhead':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="134" y1="16" x2="134" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="174" x2="136" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="134" y1="122" x2="134" y2="74" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          {/* Arms straight overhead */}
          <line x1="124" y1="76" x2="126" y2="24" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="124" cy="76" r="4.8" fill="#dc2626" />
          <circle cx="144" cy="76" r="4.8" fill="#dc2626" />
          <circle cx="136" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="144" y1="76" x2="148" y2="28" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="118" y1="22" x2="156" y2="30" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
          <circle cx="126" cy="24" r="3.5" fill="#0f172a" />
          <circle cx="148" cy="28" r="3.5" fill="#0f172a" />
          <path d="M 114 26 A 64 64 0 0 0 70 76" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="176" y="36" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">overhead</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">ribs down • zero lower-back arch</text>
        </svg>
      );
    case 'bandpass-back':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="134" y1="18" x2="134" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="128" y1="174" x2="132" y2="122" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="140" y1="174" x2="136" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="134" y1="122" x2="134" y2="74" stroke="#0f172a" strokeWidth="9" strokeLinecap="round" />
          {/* Arms reaching straight behind hips */}
          <line x1="124" y1="76" x2="86" y2="118" stroke="#94a3b8" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="124" cy="76" r="4.8" fill="#dc2626" />
          <circle cx="144" cy="76" r="4.8" fill="#dc2626" />
          <circle cx="136" cy="52" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="144" y1="76" x2="106" y2="124" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="78" y1="115" x2="114" y2="127" stroke="#d97706" strokeWidth="4" strokeLinecap="round" />
          <circle cx="86" cy="118" r="3.5" fill="#0f172a" />
          <circle cx="106" cy="124" r="3.5" fill="#0f172a" />
          <path d="M 74 104 A 70 70 0 0 1 116 28" fill="none" stroke="#0d9488" strokeWidth="2.3" strokeDasharray="3 3" markerEnd={m} />
          <text x="18" y="148" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">behind hips</text>
          <text x="176" y="54" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">reverse slow</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">pain-free range • keep band taut</text>
        </svg>
      );

    /* =================== 43. DOORWAY CHEST STRETCH =================== */
    case 'doorchest-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Doorframe upright jamb + lintel */}
          <rect x="156" y="24" width="14" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
          <line x1="156" y1="24" x2="216" y2="24" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
          {/* Standing upright behind jamb */}
          <line x1="116" y1="174" x2="118" y2="120" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="118" y1="120" x2="118" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="122" y1="80" x2="122" y2="98" stroke="#dc2626" strokeWidth="6.8" strokeLinecap="round" />
          <circle cx="120" cy="54" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* 90-degree bent arm braced on doorframe */}
          <polyline points="120,82 154,82 154,46" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 142 82 L 142 70 L 154 70" fill="none" stroke="#7c3aed" strokeWidth="1.6" />
          <text x="178" y="60" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">90° brace</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">elbow at shoulder ht • tall spine</text>
        </svg>
      );
    case 'doorchest-lean':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Doorframe jamb behind torso */}
          <rect x="156" y="24" width="14" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
          <line x1="156" y1="24" x2="216" y2="24" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
          {/* Forearm anchored on left edge of jamb */}
          <polyline points="174,82 154,82 154,46" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Split-stance forward step through doorway */}
          <line x1="88" y1="174" x2="146" y2="122" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <polyline points="146,122 182,142 184,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="146" y1="122" x2="172" y2="82" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="164" y1="84" x2="174" y2="100" stroke="#dc2626" strokeWidth="6.8" strokeLinecap="round" />
          <circle cx="182" cy="58" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="108" y1="102" x2="138" y2="102" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="20" y="105" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">step forward</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">gentle lean forward • hold 30s</text>
        </svg>
      );
    case 'doorchest-cue':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="156" y="24" width="14" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
          <line x1="156" y1="24" x2="216" y2="24" stroke="#475569" strokeWidth="2.8" strokeLinecap="round" />
          <polyline points="174,82 154,82 154,46" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="88" y1="174" x2="146" y2="122" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <polyline points="146,122 182,142 184,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="146" y1="122" x2="172" y2="82" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="164" y1="84" x2="174" y2="100" stroke="#dc2626" strokeWidth="6.8" strokeLinecap="round" />
          <circle cx="182" cy="58" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Neutral stacked rib guide */}
          <line x1="158" y1="74" x2="132" y2="116" stroke="#64748b" strokeWidth="1.3" strokeDasharray="4 4" />
          <text x="20" y="68" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">no rib flare</text>
          <text x="202" y="74" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">no shrug</text>
          <text x="196" y="126" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">slow exhale</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">keep ribs down • zero pinch</text>
        </svg>
      );

    /* =================== 44. SEATED HAMSTRING STRETCH =================== */
    case 'seatham-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="88" y1="38" x2="88" y2="158" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Legs flat on mat + hamstring highlight + toes up */}
          <line x1="102" y1="162" x2="162" y2="162" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          <polyline points="88,158 206,160 208,138" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Upright torso & arms */}
          <line x1="88" y1="158" x2="88" y2="96" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="88" y1="104" x2="116" y2="148" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="90" cy="74" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M 88 144 L 102 144 L 102 158" fill="none" stroke="#7c3aed" strokeWidth="1.8" />
          <text x="116" y="78" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">tall spine</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">knees soft • toes gently up</text>
        </svg>
      );
    case 'seatham-hinge':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="102" y1="162" x2="162" y2="162" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          <polyline points="88,158 206,160 208,138" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Flat back hinged forward from hips */}
          <line x1="80" y1="146" x2="134" y2="94" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="88" y1="158" x2="140" y2="108" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="138" y1="112" x2="188" y2="144" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="154" cy="92" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="88" cy="158" r="3.8" fill="#7c3aed" />
          <path d="M 110 158 A 22 22 0 0 0 104 142" fill="none" stroke="#7c3aed" strokeWidth="1.9" />
          <line x1="166" y1="110" x2="196" y2="128" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="176" y="80" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">hinge hips</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">flat back • stop at mild pull</text>
        </svg>
      );
    case 'seatham-cue':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="102" y1="162" x2="162" y2="162" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          <polyline points="88,158 206,160 208,138" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="80" y1="146" x2="134" y2="94" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="88" y1="158" x2="140" y2="108" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="138" y1="112" x2="188" y2="144" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="154" cy="92" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="206" cy="160" r="3.8" fill="#7c3aed" />
          <text x="36" y="106" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">no round</text>
          <text x="194" y="126" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">flex ankle</text>
          <text x="186" y="62" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">hold 30s</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">breathe slow • never bounce</text>
        </svg>
      );

    /* =================== 45. JUMPING JACKS =================== */
    case 'jjack-start':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Feet together, arms down */}
          <line x1="132" y1="174" x2="136" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="148" y1="174" x2="144" y2="122" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="133" y1="152" x2="134" y2="172" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="147" y1="152" x2="146" y2="172" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="122" x2="140" y2="76" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="120" cy="78" r="4.5" fill="#dc2626" />
          <circle cx="160" cy="78" r="4.5" fill="#dc2626" />
          <circle cx="140" cy="54" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="120" y1="78" x2="112" y2="126" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="160" y1="78" x2="168" y2="126" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          {/* Sweeping outward arrows */}
          <path d="M 104 114 Q 68 74 96 36" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <path d="M 176 114 Q 212 74 184 36" fill="none" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <line x1="118" y1="164" x2="90" y2="164" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <line x1="162" y1="164" x2="190" y2="164" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="204" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">spring out</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">tall posture • knees soft</text>
        </svg>
      );
    case 'jjack-open':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="100" y1="172" x2="180" y2="172" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          {/* Star open — wide stance lifted slightly off floor */}
          <line x1="132" y1="118" x2="96" y2="162" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="148" y1="118" x2="184" y2="162" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="108" y1="147" x2="97" y2="160" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          <line x1="172" y1="147" x2="183" y2="160" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          <line x1="140" y1="118" x2="140" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="120" cy="74" r="4.8" fill="#dc2626" />
          <circle cx="160" cy="74" r="4.8" fill="#dc2626" />
          <circle cx="140" cy="50" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Soft overhead arms */}
          <polyline points="120,74 96,46 124,22" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="160,74 184,46 156,22" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="198" y="52" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">wide star</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">arms overhead • soft elbows</text>
        </svg>
      );
    case 'jjack-land':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Soft-knee landing, knees tracking over feet */}
          <polyline points="132,124 114,148 112,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="148,124 166,148 168,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="114" cy="148" r="3.6" fill="#7c3aed" />
          <circle cx="166" cy="148" r="3.6" fill="#7c3aed" />
          <line x1="140" y1="124" x2="140" y2="80" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="120" cy="82" r="4.5" fill="#dc2626" />
          <circle cx="160" cy="82" r="4.5" fill="#dc2626" />
          <circle cx="140" cy="58" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="120" y1="82" x2="108" y2="126" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <line x1="160" y1="82" x2="172" y2="126" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M 96 42 Q 70 80 100 118" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <path d="M 184 42 Q 210 80 180 118" fill="none" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="196" y="142" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">soft knees</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">land midfoot • absorb quietly</text>
        </svg>
      );

    /* =================== 46. MOUNTAIN CLIMBERS =================== */
    case 'mclimber-plank':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="48" y1="160" x2="216" y2="84" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Back & near legs straight */}
          <line x1="52" y1="162" x2="120" y2="132" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          <line x1="58" y1="162" x2="120" y2="132" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="120" y1="132" x2="192" y2="98" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="192" y1="98" x2="194" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="212" cy="84" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="192" cy="98" r="3.8" fill="#dc2626" />
          <circle cx="120" cy="132" r="3.5" fill="#7c3aed" />
          <text x="62" y="88" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">level plank</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">wrists under shoulders • brace</text>
        </svg>
      );
    case 'mclimber-drive':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Back leg straight anchored */}
          <line x1="52" y1="162" x2="120" y2="132" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
          {/* Near leg driven forward toward chest */}
          <polyline points="120,132 162,138 144,158" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="162" cy="138" r="3.8" fill="#7c3aed" />
          <line x1="120" y1="132" x2="192" y2="98" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="192" y1="98" x2="194" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="212" cy="84" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="108" y1="96" x2="146" y2="96" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="46" y="80" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">knee to chest</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">keep hips level • quiet spine</text>
        </svg>
      );
    case 'mclimber-switch':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Alternating leg tucked forward */}
          <polyline points="120,132 158,136 140,158" fill="none" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Near leg driven back */}
          <line x1="120" y1="132" x2="54" y2="162" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="120" y1="132" x2="192" y2="98" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="192" y1="98" x2="194" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="212" cy="84" r="11" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="94" y1="92" x2="146" y2="92" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerStart={m} markerEnd={m} />
          <text x="84" y="76" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">alt switch</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">smooth rhythm • steady breathing</text>
        </svg>
      );

    /* =================== 47. DOWNWARD-FACING DOG =================== */
    case 'downdog-table':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Tabletop setup with toes tucked */}
          <polyline points="54,165 92,165 92,114" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="54" y1="154" x2="54" y2="165" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="92" y1="114" x2="182" y2="114" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="182" y1="114" x2="182" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="182" y1="165" x2="196" y2="165" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="204" cy="108" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="92" y1="96" x2="114" y2="48" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="126" y="54" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">hips up &amp; back</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">tuck toes • spread fingers wide</text>
        </svg>
      );
    case 'downdog-press':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Inverted-V with softly bent knees */}
          <line x1="56" y1="152" x2="66" y2="165" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <polyline points="66,165 96,108 136,58" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="74" y1="150" x2="94" y2="112" stroke="#dc2626" strokeWidth="6.2" strokeLinecap="round" />
          {/* Torso & arms in long diagonal line */}
          <line x1="136" y1="58" x2="176" y2="118" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="176" y1="118" x2="208" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="208" y1="165" x2="220" y2="165" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="164" cy="126" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="186" y1="92" x2="154" y2="48" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="178" y="56" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">press back</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">push mat away • long spine</text>
        </svg>
      );
    case 'downdog-align':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="34" y="168" width="212" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <line x1="136" y1="48" x2="216" y2="166" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Straight aligned inverted-V */}
          <line x1="56" y1="164" x2="66" y2="165" stroke="#0f172a" strokeWidth="4.4" strokeLinecap="round" />
          <line x1="64" y1="164" x2="136" y2="58" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="68" y1="156" x2="116" y2="86" stroke="#dc2626" strokeWidth="6.4" strokeLinecap="round" />
          <line x1="136" y1="58" x2="176" y2="118" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="176" y1="118" x2="208" y2="165" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
          <line x1="208" y1="165" x2="220" y2="165" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="164" cy="126" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <circle cx="136" cy="58" r="4" fill="#7c3aed" />
          <line x1="42" y1="128" x2="46" y2="160" stroke="#0d9488" strokeWidth="2.2" markerEnd={m} />
          <text x="16" y="112" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">heels heavy</text>
          <text x="166" y="62" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">long spine</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">ears by arms • breathe deep</text>
        </svg>
      );

    /* =================== 48. CHILD'S POSE =================== */
    case 'childpose-kneel':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="168" width="220" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Seated kneeling upright on heels */}
          <polyline points="52,164 104,164 68,142" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="68" y1="142" x2="74" y2="88" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="74" y1="94" x2="98" y2="146" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="76" cy="66" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <path d="M 106 82 Q 162 96 196 144" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="126" y="74" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">fold forward</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">big toes touch • knees comfortable</text>
        </svg>
      );
    case 'childpose-reach':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="168" width="220" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          {/* Hips folded back onto heels */}
          <polyline points="54,164 106,164 64,146" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 64 146 Q 94 114 142 134" fill="none" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="142" y1="134" x2="222" y2="162" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <line x1="222" y1="162" x2="232" y2="164" stroke="#0f172a" strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="158" cy="144" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="158" y1="114" x2="212" y2="134" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="124" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">walk hands out</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hips heavy to heels • lengthen</text>
        </svg>
      );
    case 'childpose-breathe':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="30" y="168" width="220" height="8" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.2" />
          <polyline points="54,164 106,164 60,150" fill="none" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 60 150 Q 92 122 142 142" fill="none" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" />
          <line x1="142" y1="142" x2="222" y2="164" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          {/* Forehead resting gently on mat */}
          <circle cx="158" cy="156" r="10" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="148" y1="166" x2="168" y2="166" stroke="#7c3aed" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="98" y1="88" x2="98" y2="116" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" markerEnd={m} />
          <text x="40" y="74" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">expand back</text>
          <text x="146" y="106" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">forehead rest</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">slow nasal breaths • hold 30–60s</text>
        </svg>
      );

    /* =================== 49. KETTLEBELL GOBLET SQUAT =================== */
    case 'kbgoblet-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="136" y1="26" x2="136" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="136" y1="174" x2="138" y2="122" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="138" y1="146" x2="138" y2="122" stroke="#dc2626" strokeWidth="7.8" strokeLinecap="round" />
          <line x1="138" y1="122" x2="140" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="142" cy="50" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Arms holding kettlebell at chest */}
          <polyline points="140,78 148,108 164,90" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 162 85 C 160 74 176 74 174 85" fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="168" cy="92" r="8.5" fill="#0f172a" />
          <line x1="102" y1="74" x2="102" y2="120" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="24" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">sit between</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">bell tight to chest • brace core</text>
        </svg>
      );
    case 'kbgoblet-bottom':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="90" y1="136" x2="170" y2="136" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Deep upright goblet squat */}
          <line x1="138" y1="174" x2="158" y2="134" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="158" y1="134" x2="108" y2="142" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="108" y1="142" x2="132" y2="86" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="138" cy="66" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Elbows tucked inside knees, KB close to chest */}
          <polyline points="132,92 146,126 160,104" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 158 101 C 156 90 172 90 170 101" fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="164" cy="108" r="8.5" fill="#0f172a" />
          <circle cx="146" cy="126" r="3.6" fill="#7c3aed" />
          <text x="176" y="134" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">elbows inside</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">tall chest • heels stay grounded</text>
        </svg>
      );
    case 'kbgoblet-drive':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="136" y1="26" x2="136" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="136" y1="174" x2="138" y2="122" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="138" y1="146" x2="138" y2="122" stroke="#dc2626" strokeWidth="7.8" strokeLinecap="round" />
          <line x1="138" y1="122" x2="140" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="142" cy="50" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <polyline points="140,78 148,108 164,90" fill="none" stroke="#0f172a" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 162 85 C 160 74 176 74 174 85" fill="none" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="168" cy="92" r="8.5" fill="#0f172a" />
          <line x1="102" y1="124" x2="102" y2="72" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="24" y="96" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">drive floor</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale • stand tall &amp; glutes tight</text>
        </svg>
      );

    /* =================== 50. TWO-HAND KETTLEBELL SWING =================== */
    case 'kbswing-hike':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Deep athletic hip hinge */}
          <line x1="138" y1="174" x2="144" y2="134" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="144" y1="134" x2="96" y2="110" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="96" y1="110" x2="154" y2="78" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="170" cy="66" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Arms hiked back + tilted kettlebell */}
          <line x1="152" y1="82" x2="116" y2="132" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M 107 134 L 116 128 L 119 134 L 111 140" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="104" cy="142" r="8" fill="#0f172a" />
          <path d="M 118 150 Q 158 158 188 124" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="36" y="76" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">hinge back</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">hike high • flat neutral back</text>
        </svg>
      );
    case 'kbswing-snap':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Explosive hip extension */}
          <line x1="136" y1="174" x2="142" y2="130" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="142" y1="130" x2="126" y2="108" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="126" y1="108" x2="148" y2="66" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="156" cy="46" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Arms swinging forward with bell */}
          <line x1="146" y1="72" x2="186" y2="114" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M 184 112 L 194 118 L 190 124 L 180 118" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="198" cy="122" r="8" fill="#0f172a" />
          <line x1="84" y1="108" x2="116" y2="108" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <path d="M 206 114 Q 222 94 220 72" fill="none" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="18" y="104" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">snap hips</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">power from hips • loose arms</text>
        </svg>
      );
    case 'kbswing-float':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <line x1="132" y1="26" x2="132" y2="176" stroke="#64748b" strokeWidth="1.2" strokeDasharray="4 4" />
          {/* Tall standing plank */}
          <line x1="130" y1="174" x2="132" y2="120" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="132" y1="136" x2="132" y2="120" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <circle cx="132" cy="122" r="5" fill="#dc2626" />
          <line x1="132" y1="120" x2="132" y2="72" stroke="#0f172a" strokeWidth="8.5" strokeLinecap="round" />
          <circle cx="132" cy="50" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Straight arms floating horizontal KB at chest height */}
          <line x1="132" y1="78" x2="194" y2="78" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M 193 73 L 204 73 L 204 83 L 193 83 Z" fill="none" stroke="#0f172a" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="212" cy="78" r="8.5" fill="#0f172a" />
          <text x="176" y="56" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">chest float</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">tall plank • don’t lean back</text>
        </svg>
      );

    /* =================== 51. SMITH MACHINE SQUAT =================== */
    case 'smithsq-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Smith machine fixed steel guide rail & safety pegs */}
          <rect x="108" y="170" width="66" height="6" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <rect x="136" y="18" width="8" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="120" y1="18" x2="160" y2="18" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <line x1="131" y1="56" x2="136" y2="56" stroke="#475569" strokeWidth="2" />
          <line x1="131" y1="80" x2="136" y2="80" stroke="#475569" strokeWidth="2" />
          <line x1="131" y1="104" x2="136" y2="104" stroke="#475569" strokeWidth="2" />
          <rect x="126" y="130" width="10" height="5" rx="1" fill="#d97706" />
          {/* Lifter standing with feet slightly ahead of rail */}
          <line x1="156" y1="174" x2="148" y2="140" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="148" y1="140" x2="136" y2="108" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <line x1="136" y1="108" x2="140" y2="62" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <circle cx="142" cy="42" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Fixed-track bar carriage & plate */}
          <rect x="133" y="57" width="14" height="10" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <circle cx="140" cy="62" r="7.5" fill="#0f172a" />
          <circle cx="140" cy="62" r="2.5" fill="#fff" />
          <line x1="174" y1="56" x2="174" y2="110" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="184" y="78" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">fixed rail</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">feet slightly forward • unlock bar</text>
        </svg>
      );
    case 'smithsq-bottom':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="108" y="170" width="66" height="6" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <rect x="136" y="18" width="8" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="120" y1="18" x2="160" y2="18" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <line x1="131" y1="56" x2="136" y2="56" stroke="#475569" strokeWidth="2" />
          <line x1="131" y1="80" x2="136" y2="80" stroke="#475569" strokeWidth="2" />
          <line x1="131" y1="104" x2="136" y2="104" stroke="#475569" strokeWidth="2" />
          <rect x="126" y="130" width="10" height="5" rx="1" fill="#d97706" />
          {/* Deep squat seated back behind vertical rail */}
          <line x1="156" y1="174" x2="158" y2="134" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="158" y1="134" x2="108" y2="136" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
          <line x1="108" y1="136" x2="140" y2="96" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <circle cx="146" cy="76" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <rect x="133" y="91" width="14" height="10" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <circle cx="140" cy="96" r="7.5" fill="#0f172a" />
          <circle cx="140" cy="96" r="2.5" fill="#fff" />
          <circle cx="158" cy="134" r="3.5" fill="#7c3aed" />
          <text x="176" y="136" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">parallel</text>
          <text x="24" y="128" fontFamily="monospace" fontSize="9.5" fill="#d97706" fontWeight="700">safety hook</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">sit back into bar • heels flat</text>
        </svg>
      );
    case 'smithsq-drive':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="108" y="170" width="66" height="6" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <rect x="136" y="18" width="8" height="152" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="120" y1="18" x2="160" y2="18" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <line x1="131" y1="56" x2="136" y2="56" stroke="#475569" strokeWidth="2" />
          <line x1="131" y1="80" x2="136" y2="80" stroke="#475569" strokeWidth="2" />
          <line x1="131" y1="104" x2="136" y2="104" stroke="#475569" strokeWidth="2" />
          <rect x="126" y="130" width="10" height="5" rx="1" fill="#d97706" />
          <line x1="156" y1="174" x2="148" y2="140" stroke="#0f172a" strokeWidth="5.8" strokeLinecap="round" />
          <line x1="148" y1="140" x2="136" y2="108" stroke="#dc2626" strokeWidth="8" strokeLinecap="round" />
          <line x1="136" y1="108" x2="140" y2="62" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          <circle cx="142" cy="42" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <rect x="133" y="57" width="14" height="10" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <circle cx="140" cy="62" r="7.5" fill="#0f172a" />
          <circle cx="140" cy="62" r="2.5" fill="#fff" />
          <line x1="174" y1="114" x2="174" y2="58" stroke="#0d9488" strokeWidth="2.4" markerEnd={m} />
          <text x="184" y="84" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">drive up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale • rack twist at top</text>
        </svg>
      );

    /* =================== 52. SMITH MACHINE INCLINE PRESS =================== */
    case 'smithincl-setup':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          {/* Smith machine vertical rail & safety stop */}
          <rect x="64" y="170" width="88" height="6" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <rect x="104" y="16" width="8" height="154" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="88" y1="16" x2="128" y2="16" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <line x1="99" y1="46" x2="104" y2="46" stroke="#475569" strokeWidth="2" />
          <line x1="99" y1="68" x2="104" y2="68" stroke="#475569" strokeWidth="2" />
          <line x1="99" y1="90" x2="104" y2="90" stroke="#475569" strokeWidth="2" />
          <rect x="94" y="106" width="10" height="5" rx="1" fill="#d97706" />
          {/* Incline bench */}
          <line x1="72" y1="108" x2="140" y2="152" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="124" x2="94" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="152" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          {/* Lifter */}
          <polyline points="146,140 194,132 208,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="144" y1="140" x2="90" y2="100" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="78" cy="83" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Extended arm + sliding bar carriage */}
          <line x1="108" y1="108" x2="108" y2="48" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <rect x="101" y="43" width="14" height="10" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <circle cx="108" cy="48" r="7.5" fill="#0f172a" />
          <circle cx="108" cy="48" r="2.5" fill="#fff" />
          <line x1="136" y1="48" x2="136" y2="94" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="146" y="72" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">vertical bar</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">30°–45° bench • chest under bar</text>
        </svg>
      );
    case 'smithincl-bottom':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="64" y="170" width="88" height="6" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <rect x="104" y="16" width="8" height="154" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="88" y1="16" x2="128" y2="16" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <line x1="99" y1="46" x2="104" y2="46" stroke="#475569" strokeWidth="2" />
          <line x1="99" y1="68" x2="104" y2="68" stroke="#475569" strokeWidth="2" />
          <line x1="99" y1="90" x2="104" y2="90" stroke="#475569" strokeWidth="2" />
          <rect x="94" y="106" width="10" height="5" rx="1" fill="#d97706" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="124" x2="94" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="152" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          <polyline points="146,140 194,132 208,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="144" y1="140" x2="90" y2="100" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="78" cy="83" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          {/* Bent arm lowered along fixed vertical rail */}
          <polyline points="108,108 128,122 108,92" fill="none" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="101" y="87" width="14" height="10" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <circle cx="108" cy="92" r="7.5" fill="#0f172a" />
          <circle cx="108" cy="92" r="2.5" fill="#fff" />
          <circle cx="128" cy="122" r="3.5" fill="#7c3aed" />
          <text x="16" y="136" fontFamily="monospace" fontSize="9.5" fill="#d97706" fontWeight="700">stops set</text>
          <text x="146" y="98" fontFamily="monospace" fontSize="9.5" fill="#6d28d9" fontWeight="700">~45° tuck</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">upper chest hover • pause 1s</text>
        </svg>
      );
    case 'smithincl-press':
      return (
        <svg className={className} viewBox="0 0 280 210" aria-hidden="true">
          {arrowDef}
          <line x1="20" y1="176" x2="260" y2="176" stroke="#94a3b8" strokeWidth="2" />
          <rect x="64" y="170" width="88" height="6" rx="1.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
          <rect x="104" y="16" width="8" height="154" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
          <line x1="88" y1="16" x2="128" y2="16" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <line x1="99" y1="46" x2="104" y2="46" stroke="#475569" strokeWidth="2" />
          <line x1="99" y1="68" x2="104" y2="68" stroke="#475569" strokeWidth="2" />
          <line x1="99" y1="90" x2="104" y2="90" stroke="#475569" strokeWidth="2" />
          <rect x="94" y="106" width="10" height="5" rx="1" fill="#d97706" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="72" y1="108" x2="140" y2="152" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
          <line x1="140" y1="152" x2="174" y2="148" stroke="#e2e8f0" strokeWidth="6" strokeLinecap="round" />
          <line x1="94" y1="124" x2="94" y2="176" stroke="#475569" strokeWidth="3" />
          <line x1="158" y1="152" x2="158" y2="176" stroke="#475569" strokeWidth="3" />
          <polyline points="146,140 194,132 208,174" fill="none" stroke="#0f172a" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="144" y1="140" x2="90" y2="100" stroke="#dc2626" strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="78" cy="83" r="10.5" fill="#fff" stroke="#0f172a" strokeWidth="2.8" />
          <line x1="108" y1="108" x2="108" y2="48" stroke="#0f172a" strokeWidth="4.8" strokeLinecap="round" />
          <rect x="101" y="43" width="14" height="10" rx="2" fill="#cbd5e1" stroke="#475569" strokeWidth="1.2" />
          <circle cx="108" cy="48" r="7.5" fill="#0f172a" />
          <circle cx="108" cy="48" r="2.5" fill="#fff" />
          <line x1="136" y1="96" x2="136" y2="46" stroke="#0d9488" strokeWidth="2.3" markerEnd={m} />
          <text x="146" y="72" fontFamily="monospace" fontSize="9.5" fill="#0f766e" fontWeight="700">press up</text>
          <text x="24" y="194" fontFamily="monospace" fontSize="9" fill="#64748b">exhale • wrist twist to re-rack</text>
        </svg>
      );
    default: {
      const _exhaustive: never = poseKey;
      return _exhaustive;
    }
  }
}
