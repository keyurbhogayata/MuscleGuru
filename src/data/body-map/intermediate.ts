import type { BodyMapLayerSpec } from '../../types/exercise';
import {
  BODY_MAP_VIEWBOX,
  FRONT_PELVIS_SILHOUETTE,
  SHARED_BASE_SILHOUETTE,
  TORSO_SILHOUETTE,
} from './shared.ts';

export const INTERMEDIATE_BODY_MAP = {
  layer: 'intermediate',
  viewBox: BODY_MAP_VIEWBOX,
  views: {
    front: {
      ariaLabel: 'Interactive intermediate front human muscle diagram',
      silhouette: [TORSO_SILHOUETTE, ...SHARED_BASE_SILHOUETTE, FRONT_PELVIS_SILHOUETTE],
      regions: [
        {
          regionId: 'int-front-traps',
          muscleId: 'traps',
          shapes: [
            { kind: 'path', d: 'M157 79 Q142 87 124 96 L128 102 Q143 102 157 100 Z' },
            { kind: 'path', d: 'M183 79 Q198 87 216 96 L212 102 Q197 102 183 100 Z' },
          ],
        },
        {
          regionId: 'int-front-anterior-deltoid',
          muscleId: 'anterior-deltoid',
          shapes: [
            { kind: 'path', d: 'M113 98 L122 97 L125 106 Q120 126 119 148 L106 149 Q104 128 113 104 Z' },
            { kind: 'path', d: 'M227 98 L218 97 L215 106 Q220 126 221 148 L234 149 Q236 128 227 104 Z' },
          ],
        },
        {
          regionId: 'int-front-lateral-deltoid',
          muscleId: 'lateral-deltoid',
          shapes: [
            { kind: 'path', d: 'M111 98 Q95 104 91 128 Q89 143 97 151 L104 149 Q102 128 111 104 Z' },
            { kind: 'path', d: 'M229 98 Q245 104 249 128 Q251 143 243 151 L236 149 Q238 128 229 104 Z' },
          ],
        },
        {
          regionId: 'int-front-upper-chest',
          muscleId: 'upper-chest',
          shapes: [
            { kind: 'path', d: 'M127 105 L168 111 L168 130 Q146 130 124 126 Q125 115 127 105 Z' },
            { kind: 'path', d: 'M213 105 L172 111 L172 130 Q194 130 216 126 Q215 115 213 105 Z' },
          ],
        },
        {
          regionId: 'int-front-mid-lower-chest',
          muscleId: 'mid-lower-chest',
          shapes: [
            { kind: 'path', d: 'M124 129 Q146 133 168 133 L168 164 Q146 170 122 157 Q121 143 124 129 Z' },
            { kind: 'path', d: 'M216 129 Q194 133 172 133 L172 164 Q194 170 218 157 Q219 143 216 129 Z' },
          ],
        },
        {
          regionId: 'int-front-abs',
          muscleId: 'abs',
          shapes: [
            { kind: 'path', d: 'M147 171 Q159 173 170 170 Q181 173 193 171 L192 256 L170 274 L148 256 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 170, y1: 172, x2: 170, y2: 270, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 149, y1: 196, x2: 191, y2: 196, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 149, y1: 220, x2: 191, y2: 220, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 150, y1: 244, x2: 190, y2: 244, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-front-obliques',
          muscleId: 'obliques',
          shapes: [
            { kind: 'path', d: 'M124 166 Q134 170 144 171 L145 262 L129 258 Q125 212 124 166 Z' },
            { kind: 'path', d: 'M216 166 Q206 170 196 171 L195 262 L211 258 Q215 212 216 166 Z' },
          ],
        },
        {
          regionId: 'int-front-biceps',
          muscleId: 'biceps',
          shapes: [
            {
              kind: 'path',
              d: 'M100 154 L88 152 Q81 166 81 180 Q88 195 86 223 L95 224 Q106 196 109 162 Z',
            },
            {
              kind: 'path',
              d: 'M240 154 L252 152 Q259 166 259 180 Q252 195 254 223 L245 224 Q234 196 231 162 Z',
            },
          ],
        },
        {
          regionId: 'int-front-brachialis',
          muscleId: 'brachialis',
          shapes: [
            { kind: 'path', d: 'M79 183 Q86 196 84 223 L74 222 Q75 202 79 183 Z' },
            { kind: 'path', d: 'M261 183 Q254 196 256 223 L266 222 Q265 202 261 183 Z' },
          ],
        },
        {
          regionId: 'int-front-wrist-flexors',
          muscleId: 'wrist-flexors',
          shapes: [
            { kind: 'path', d: 'M74 228 L94 230 L80 295 L61 290 Z' },
            { kind: 'path', d: 'M266 228 L246 230 L260 295 L279 290 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 84, y1: 236, x2: 72, y2: 286, strokeOpacity: 0.24, strokeWidth: 1 },
            { kind: 'line', x1: 256, y1: 236, x2: 268, y2: 286, strokeOpacity: 0.24, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-front-hip-flexors',
          muscleId: 'hip-flexors',
          shapes: [
            { kind: 'path', d: 'M132 268 L148 269 L167 283 L167 298 L131 286 Z' },
            { kind: 'path', d: 'M208 268 L192 269 L173 283 L173 298 L209 286 Z' },
          ],
        },
        {
          regionId: 'int-front-abductors',
          muscleId: 'abductors',
          shapes: [
            { kind: 'path', d: 'M121 288 L130 291 Q127 312 126 332 L117 329 Q117 308 121 288 Z' },
            { kind: 'path', d: 'M219 288 L210 291 Q213 312 214 332 L223 329 Q223 308 219 288 Z' },
          ],
        },
        {
          regionId: 'int-front-quads',
          muscleId: 'quads',
          shapes: [
            {
              kind: 'path',
              d: 'M132 298 L153 310 Q147 358 148 396 L154 412 L127 412 Q116 376 118 334 L128 334 Q129 314 132 298 Z',
            },
            {
              kind: 'path',
              d: 'M208 298 L187 310 Q193 358 192 396 L186 412 L213 412 Q224 376 222 334 L212 334 Q211 314 208 298 Z',
            },
          ],
          detailLines: [
            { kind: 'line', x1: 141, y1: 314, x2: 140, y2: 404, strokeOpacity: 0.26, strokeWidth: 1 },
            { kind: 'line', x1: 199, y1: 314, x2: 200, y2: 404, strokeOpacity: 0.26, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-front-adductors',
          muscleId: 'adductors',
          shapes: [
            { kind: 'path', d: 'M155 312 L166 320 L160 394 L151 394 Q149 356 155 312 Z' },
            { kind: 'path', d: 'M185 312 L174 320 L180 394 L189 394 Q191 356 185 312 Z' },
          ],
        },
        {
          regionId: 'int-front-tibialis-anterior',
          muscleId: 'tibialis-anterior',
          shapes: [
            { kind: 'path', d: 'M127 434 L158 434 Q162 478 153 542 L131 542 Q121 486 127 434 Z' },
            { kind: 'path', d: 'M213 434 L182 434 Q178 478 187 542 L209 542 Q219 486 213 434 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 145, y1: 440, x2: 144, y2: 534, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 195, y1: 440, x2: 196, y2: 534, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
      ],
    },
    back: {
      ariaLabel: 'Interactive intermediate back human muscle diagram',
      silhouette: [TORSO_SILHOUETTE, ...SHARED_BASE_SILHOUETTE],
      regions: [
        {
          regionId: 'int-back-traps',
          muscleId: 'traps',
          shapes: [
            { kind: 'path', d: 'M156 84 L184 84 L213 104 L213 115 L170 166 L127 115 L127 104 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 170, y1: 86, x2: 170, y2: 162, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'path', d: 'M135 110 L166 122 M205 110 L174 122', strokeOpacity: 0.22, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-back-posterior-deltoid',
          muscleId: 'posterior-deltoid',
          shapes: [
            { kind: 'path', d: 'M113 98 L122 97 L124 106 Q120 126 119 148 L106 149 Q104 128 113 104 Z' },
            { kind: 'path', d: 'M227 98 L218 97 L216 106 Q220 126 221 148 L234 149 Q236 128 227 104 Z' },
          ],
        },
        {
          regionId: 'int-back-lateral-deltoid',
          muscleId: 'lateral-deltoid',
          shapes: [
            { kind: 'path', d: 'M111 98 Q95 104 91 128 Q89 143 97 151 L104 149 Q102 128 111 104 Z' },
            { kind: 'path', d: 'M229 98 Q245 104 249 128 Q251 143 243 151 L236 149 Q238 128 229 104 Z' },
          ],
        },
        {
          regionId: 'int-back-rhomboids-mid-back',
          muscleId: 'rhomboids-mid-back',
          shapes: [
            { kind: 'path', d: 'M132 126 L167 166 L167 176 L132 146 Z' },
            { kind: 'path', d: 'M208 126 L173 166 L173 176 L208 146 Z' },
          ],
        },
        {
          regionId: 'int-back-lats',
          muscleId: 'lats',
          shapes: [
            {
              kind: 'path',
              d: 'M122 136 L129 136 L129 148 L168 180 L168 209 L142 209 Q126 178 122 148 Z',
            },
            {
              kind: 'path',
              d: 'M218 136 L211 136 L211 148 L172 180 L172 209 L198 209 Q214 178 218 148 Z',
            },
          ],
          detailLines: [
            { kind: 'path', d: 'M131 158 L158 188 M209 158 L182 188', strokeOpacity: 0.24, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-back-lower-back',
          muscleId: 'lower-back',
          shapes: [{ kind: 'path', d: 'M142 212 L198 212 L208 262 L170 266 L132 262 Z' }],
          detailLines: [
            { kind: 'line', x1: 170, y1: 214, x2: 170, y2: 264, strokeOpacity: 0.3, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-back-triceps',
          muscleId: 'triceps',
          shapes: [
            { kind: 'path', d: 'M100 154 L88 152 Q76 184 74 222 L95 224 Q106 196 109 162 Z' },
            { kind: 'path', d: 'M240 154 L252 152 Q264 184 266 222 L245 224 Q234 196 231 162 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 90, y1: 168, x2: 86, y2: 214, strokeOpacity: 0.28, strokeWidth: 1 },
            { kind: 'line', x1: 250, y1: 168, x2: 254, y2: 214, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-back-wrist-extensors',
          muscleId: 'wrist-extensors',
          shapes: [
            { kind: 'path', d: 'M74 228 L94 230 L80 295 L61 290 Z' },
            { kind: 'path', d: 'M266 228 L246 230 L260 295 L279 290 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 83, y1: 236, x2: 71, y2: 286, strokeOpacity: 0.26, strokeWidth: 1 },
            { kind: 'line', x1: 257, y1: 236, x2: 269, y2: 286, strokeOpacity: 0.26, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-back-gluteus-medius',
          muscleId: 'gluteus-medius',
          shapes: [
            { kind: 'path', d: 'M128 265 Q148 266 164 271 L163 279 Q142 276 122 294 Q121 278 128 265 Z' },
            { kind: 'path', d: 'M212 265 Q192 266 176 271 L177 279 Q198 276 218 294 Q219 278 212 265 Z' },
          ],
        },
        {
          regionId: 'int-back-gluteus-maximus',
          muscleId: 'gluteus-maximus',
          shapes: [
            {
              kind: 'path',
              d: 'M122 297 Q142 280 165 282 Q168 278 169 276 L169 326 Q142 332 121 314 Q120 305 122 297 Z',
            },
            {
              kind: 'path',
              d: 'M218 297 Q198 280 175 282 Q172 278 171 276 L171 326 Q198 332 219 314 Q220 305 218 297 Z',
            },
          ],
        },
        {
          regionId: 'int-back-hamstrings',
          muscleId: 'hamstrings',
          shapes: [
            { kind: 'path', d: 'M121 322 Q146 336 167 330 L158 412 L127 412 Q114 366 121 322 Z' },
            { kind: 'path', d: 'M219 322 Q194 336 173 330 L182 412 L213 412 Q226 366 219 322 Z' },
          ],
        },
        {
          regionId: 'int-back-gastrocnemius',
          muscleId: 'gastrocnemius',
          shapes: [
            { kind: 'path', d: 'M128 434 L158 434 Q165 462 159 487 L143 496 L126 487 Q121 462 128 434 Z' },
            { kind: 'path', d: 'M212 434 L182 434 Q175 462 181 487 L197 496 L214 487 Q219 462 212 434 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 143, y1: 438, x2: 143, y2: 492, strokeOpacity: 0.3, strokeWidth: 1 },
            { kind: 'line', x1: 197, y1: 438, x2: 197, y2: 492, strokeOpacity: 0.3, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'int-back-soleus',
          muscleId: 'soleus',
          shapes: [
            { kind: 'path', d: 'M125 492 L143 500 L160 492 Q159 518 152 542 L132 542 Q127 518 125 492 Z' },
            { kind: 'path', d: 'M215 492 L197 500 L180 492 Q181 518 188 542 L208 542 Q213 518 215 492 Z' },
          ],
        },
      ],
    },
  },
} satisfies BodyMapLayerSpec;
