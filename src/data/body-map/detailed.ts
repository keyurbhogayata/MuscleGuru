import type { BodyMapLayerSpec } from '../../types/exercise';
import {
  BODY_MAP_VIEWBOX,
  FRONT_PELVIS_SILHOUETTE,
  SHARED_BASE_SILHOUETTE,
  TORSO_SILHOUETTE,
} from './shared.ts';

export const DETAILED_BODY_MAP = {
  layer: 'detailed',
  viewBox: BODY_MAP_VIEWBOX,
  views: {
    front: {
      ariaLabel: 'Interactive advanced front human muscle diagram',
      silhouette: [TORSO_SILHOUETTE, ...SHARED_BASE_SILHOUETTE, FRONT_PELVIS_SILHOUETTE],
      regions: [
        {
          regionId: 'det-front-upper-traps',
          muscleId: 'upper-traps',
          shapes: [
            { kind: 'path', d: 'M157 79 Q142 87 124 96 L128 102 Q143 102 157 100 Z' },
            { kind: 'path', d: 'M183 79 Q198 87 216 96 L212 102 Q197 102 183 100 Z' },
          ],
        },
        {
          regionId: 'det-front-anterior-deltoid',
          muscleId: 'anterior-deltoid',
          shapes: [
            { kind: 'path', d: 'M113 98 L122 97 L125 106 Q120 126 119 148 L106 149 Q104 128 113 104 Z' },
            { kind: 'path', d: 'M227 98 L218 97 L215 106 Q220 126 221 148 L234 149 Q236 128 227 104 Z' },
          ],
        },
        {
          regionId: 'det-front-lateral-deltoid',
          muscleId: 'lateral-deltoid',
          shapes: [
            { kind: 'path', d: 'M111 98 Q95 104 91 128 Q89 143 97 151 L104 149 Q102 128 111 104 Z' },
            { kind: 'path', d: 'M229 98 Q245 104 249 128 Q251 143 243 151 L236 149 Q238 128 229 104 Z' },
          ],
        },
        {
          regionId: 'det-front-upper-chest',
          muscleId: 'upper-chest',
          shapes: [
            { kind: 'path', d: 'M127 105 L168 111 L168 130 Q146 130 124 126 Q125 115 127 105 Z' },
            { kind: 'path', d: 'M213 105 L172 111 L172 130 Q194 130 216 126 Q215 115 213 105 Z' },
          ],
        },
        {
          regionId: 'det-front-mid-lower-chest',
          muscleId: 'mid-lower-chest',
          shapes: [
            { kind: 'path', d: 'M124 129 Q146 133 168 133 L168 164 Q146 170 122 157 Q121 143 124 129 Z' },
            { kind: 'path', d: 'M216 129 Q194 133 172 133 L172 164 Q194 170 218 157 Q219 143 216 129 Z' },
          ],
        },
        {
          regionId: 'det-front-serratus-anterior',
          muscleId: 'serratus-anterior',
          shapes: [
            {
              kind: 'path',
              d: 'M116 161 L128 169 L126 176 L128 183 L125 190 L127 197 L124 203 Q118 197 116 184 Q114 172 116 161 Z',
            },
            {
              kind: 'path',
              d: 'M224 161 L212 169 L214 176 L212 183 L215 190 L213 197 L216 203 Q222 197 224 184 Q226 172 224 161 Z',
            },
          ],
          detailLines: [
            { kind: 'line', x1: 117, y1: 173, x2: 125, y2: 176, strokeOpacity: 0.3, strokeWidth: 1 },
            { kind: 'line', x1: 117, y1: 186, x2: 124, y2: 190, strokeOpacity: 0.3, strokeWidth: 1 },
            { kind: 'line', x1: 223, y1: 173, x2: 215, y2: 176, strokeOpacity: 0.3, strokeWidth: 1 },
            { kind: 'line', x1: 223, y1: 186, x2: 216, y2: 190, strokeOpacity: 0.3, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-front-rectus-abdominis',
          muscleId: 'rectus-abdominis',
          shapes: [
            { kind: 'path', d: 'M147 171 Q159 173 170 170 Q181 173 193 171 L192 256 L170 274 L148 256 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 170, y1: 172, x2: 170, y2: 270, strokeOpacity: 0.34, strokeWidth: 1 },
            { kind: 'line', x1: 149, y1: 196, x2: 191, y2: 196, strokeOpacity: 0.34, strokeWidth: 1 },
            { kind: 'line', x1: 149, y1: 220, x2: 191, y2: 220, strokeOpacity: 0.34, strokeWidth: 1 },
            { kind: 'line', x1: 150, y1: 244, x2: 190, y2: 244, strokeOpacity: 0.34, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-front-obliques',
          muscleId: 'obliques',
          shapes: [
            {
              kind: 'path',
              d: 'M131 169 Q138 170 144 171 L145 262 L129 258 Q126 232 126 207 L130 202 L131 169 Z',
            },
            {
              kind: 'path',
              d: 'M209 169 Q202 170 196 171 L195 262 L211 258 Q214 232 214 207 L210 202 L209 169 Z',
            },
          ],
        },
        {
          regionId: 'det-front-biceps-long-head',
          muscleId: 'biceps-long-head',
          shapes: [
            {
              kind: 'path',
              d: 'M94 153 L88 152 Q81 166 81 180 Q88 195 86 223 L90 223 Q94 196 95 178 Q96 164 94 153 Z',
            },
            {
              kind: 'path',
              d: 'M246 153 L252 152 Q259 166 259 180 Q252 195 254 223 L250 223 Q246 196 245 178 Q244 164 246 153 Z',
            },
          ],
        },
        {
          regionId: 'det-front-biceps-short-head',
          muscleId: 'biceps-short-head',
          shapes: [
            {
              kind: 'path',
              d: 'M100 154 L97 153 Q99 164 98 178 Q97 196 93 224 L95 224 Q106 196 109 162 Z',
            },
            {
              kind: 'path',
              d: 'M240 154 L243 153 Q241 164 242 178 Q243 196 247 224 L245 224 Q234 196 231 162 Z',
            },
          ],
        },
        {
          regionId: 'det-front-brachialis',
          muscleId: 'brachialis',
          shapes: [
            { kind: 'path', d: 'M79 183 Q86 196 84 223 L74 222 Q75 202 79 183 Z' },
            { kind: 'path', d: 'M261 183 Q254 196 256 223 L266 222 Q265 202 261 183 Z' },
          ],
        },
        {
          regionId: 'det-front-brachioradialis',
          muscleId: 'brachioradialis',
          shapes: [
            { kind: 'path', d: 'M74 228 L82 229 Q80 247 71 264 L66 263 Q69 245 74 228 Z' },
            { kind: 'path', d: 'M266 228 L258 229 Q260 247 269 264 L274 263 Q271 245 266 228 Z' },
          ],
        },
        {
          regionId: 'det-front-wrist-flexors',
          muscleId: 'wrist-flexors',
          shapes: [
            { kind: 'path', d: 'M85 229 L94 230 L80 295 L61 290 L66 267 L73 267 Q83 248 85 229 Z' },
            { kind: 'path', d: 'M255 229 L246 230 L260 295 L279 290 L274 267 L267 267 Q257 248 255 229 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 86, y1: 238, x2: 73, y2: 286, strokeOpacity: 0.24, strokeWidth: 1 },
            { kind: 'line', x1: 254, y1: 238, x2: 267, y2: 286, strokeOpacity: 0.24, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-front-hip-flexors',
          muscleId: 'hip-flexors',
          shapes: [
            { kind: 'path', d: 'M132 268 L148 269 L167 283 L167 298 L131 286 Z' },
            { kind: 'path', d: 'M208 268 L192 269 L173 283 L173 298 L209 286 Z' },
          ],
        },
        {
          regionId: 'det-front-abductors',
          muscleId: 'abductors',
          shapes: [
            { kind: 'path', d: 'M121 288 L130 291 Q127 312 126 332 L117 329 Q117 308 121 288 Z' },
            { kind: 'path', d: 'M219 288 L210 291 Q213 312 214 332 L223 329 Q223 308 219 288 Z' },
          ],
        },
        {
          regionId: 'det-front-vastus-lateralis',
          muscleId: 'vastus-lateralis',
          shapes: [
            {
              kind: 'path',
              d: 'M131 304 L134 306 Q129 354 132 404 L126 404 Q117 372 118 334 L128 334 Q129 318 131 304 Z',
            },
            {
              kind: 'path',
              d: 'M209 304 L206 306 Q211 354 208 404 L214 404 Q223 372 222 334 L212 334 Q211 318 209 304 Z',
            },
          ],
        },
        {
          regionId: 'det-front-rectus-femoris',
          muscleId: 'rectus-femoris',
          shapes: [
            { kind: 'path', d: 'M137 298 L150 306 Q146 356 144 406 L136 406 Q134 356 138 308 Z' },
            { kind: 'path', d: 'M203 298 L190 306 Q194 356 196 406 L204 406 Q206 356 202 308 Z' },
          ],
        },
        {
          regionId: 'det-front-vastus-medialis',
          muscleId: 'vastus-medialis',
          shapes: [
            { kind: 'path', d: 'M154 359 Q162 374 160 395 Q158 408 153 412 Q147 410 147 400 Q148 380 154 359 Z' },
            { kind: 'path', d: 'M186 359 Q178 374 180 395 Q182 408 187 412 Q193 410 193 400 Q192 380 186 359 Z' },
          ],
        },
        {
          regionId: 'det-front-adductors',
          muscleId: 'adductors',
          shapes: [
            { kind: 'path', d: 'M153 308 L166 320 Q165 344 163 364 Q158 352 150 351 Q150 330 153 308 Z' },
            { kind: 'path', d: 'M187 308 L174 320 Q175 344 177 364 Q182 352 190 351 Q190 330 187 308 Z' },
          ],
        },
        {
          regionId: 'det-front-tibialis-anterior',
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
      ariaLabel: 'Interactive advanced back human muscle diagram',
      silhouette: [TORSO_SILHOUETTE, ...SHARED_BASE_SILHOUETTE],
      regions: [
        {
          regionId: 'det-back-upper-traps',
          muscleId: 'upper-traps',
          shapes: [
            { kind: 'path', d: 'M156 84 L184 84 L213 104 L213 116 L170 118 L127 116 L127 104 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 170, y1: 86, x2: 170, y2: 116, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-back-mid-traps',
          muscleId: 'mid-traps',
          shapes: [{ kind: 'path', d: 'M138 120 L202 120 L189 142 L151 142 Z' }],
          detailLines: [
            { kind: 'line', x1: 170, y1: 121, x2: 170, y2: 141, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-back-lower-traps',
          muscleId: 'lower-traps',
          shapes: [{ kind: 'path', d: 'M155 144 L185 144 L170 172 Z' }],
          detailLines: [
            { kind: 'line', x1: 170, y1: 145, x2: 170, y2: 170, strokeOpacity: 0.28, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-back-posterior-deltoid',
          muscleId: 'posterior-deltoid',
          shapes: [
            { kind: 'path', d: 'M113 98 L122 97 L124 106 Q120 126 119 148 L106 149 Q104 128 113 104 Z' },
            { kind: 'path', d: 'M227 98 L218 97 L216 106 Q220 126 221 148 L234 149 Q236 128 227 104 Z' },
          ],
        },
        {
          regionId: 'det-back-lateral-deltoid',
          muscleId: 'lateral-deltoid',
          shapes: [
            { kind: 'path', d: 'M111 98 Q95 104 91 128 Q89 143 97 151 L104 149 Q102 128 111 104 Z' },
            { kind: 'path', d: 'M229 98 Q245 104 249 128 Q251 143 243 151 L236 149 Q238 128 229 104 Z' },
          ],
        },
        {
          regionId: 'det-back-infraspinatus',
          muscleId: 'infraspinatus',
          shapes: [
            { kind: 'path', d: 'M124 120 L135 120 L146 141 L123 143 Z' },
            { kind: 'path', d: 'M216 120 L205 120 L194 141 L217 143 Z' },
          ],
        },
        {
          regionId: 'det-back-teres-major',
          muscleId: 'teres-major',
          shapes: [
            { kind: 'path', d: 'M121 151 L142 144 L139 156 L121 164 Z' },
            { kind: 'path', d: 'M219 151 L198 144 L201 156 L219 164 Z' },
          ],
        },
        {
          regionId: 'det-back-rhomboids-mid-back',
          muscleId: 'rhomboids-mid-back',
          shapes: [
            { kind: 'path', d: 'M145 144 L152 144 L166 174 L166 182 L141 157 Z' },
            { kind: 'path', d: 'M195 144 L188 144 L174 174 L174 182 L199 157 Z' },
          ],
        },
        {
          regionId: 'det-back-lats',
          muscleId: 'lats',
          shapes: [
            {
              kind: 'path',
              d: 'M121 167 L139 160 L168 187 L168 209 L142 209 Q127 188 121 167 Z',
            },
            {
              kind: 'path',
              d: 'M219 167 L201 160 L172 187 L172 209 L198 209 Q213 188 219 167 Z',
            },
          ],
          detailLines: [
            { kind: 'path', d: 'M131 171 L158 195 M209 171 L182 195', strokeOpacity: 0.24, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-back-lower-back',
          muscleId: 'lower-back',
          shapes: [{ kind: 'path', d: 'M142 212 L198 212 L208 262 L170 266 L132 262 Z' }],
          detailLines: [
            { kind: 'line', x1: 170, y1: 214, x2: 170, y2: 264, strokeOpacity: 0.3, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-back-triceps-lateral-head',
          muscleId: 'triceps-lateral-head',
          shapes: [
            { kind: 'path', d: 'M88 152 L96 154 Q93 176 86 196 L76 202 Q78 178 88 152 Z' },
            { kind: 'path', d: 'M252 152 L244 154 Q247 176 254 196 L264 202 Q262 178 252 152 Z' },
          ],
        },
        {
          regionId: 'det-back-triceps-long-head',
          muscleId: 'triceps-long-head',
          shapes: [
            { kind: 'path', d: 'M99 154 L109 162 Q105 182 98 202 L89 196 Q95 176 99 154 Z' },
            { kind: 'path', d: 'M241 154 L231 162 Q235 182 242 202 L251 196 Q245 176 241 154 Z' },
          ],
        },
        {
          regionId: 'det-back-triceps-medial-head',
          muscleId: 'triceps-medial-head',
          shapes: [
            { kind: 'path', d: 'M75 205 L87 199 L97 205 L95 224 L74 222 Z' },
            { kind: 'path', d: 'M265 205 L253 199 L243 205 L245 224 L266 222 Z' },
          ],
        },
        {
          regionId: 'det-back-brachioradialis',
          muscleId: 'brachioradialis',
          shapes: [
            { kind: 'path', d: 'M74 228 L82 229 Q80 247 71 264 L66 263 Q69 245 74 228 Z' },
            { kind: 'path', d: 'M266 228 L258 229 Q260 247 269 264 L274 263 Q271 245 266 228 Z' },
          ],
        },
        {
          regionId: 'det-back-wrist-extensors',
          muscleId: 'wrist-extensors',
          shapes: [
            { kind: 'path', d: 'M85 229 L94 230 L80 295 L61 290 L66 267 L73 267 Q83 248 85 229 Z' },
            { kind: 'path', d: 'M255 229 L246 230 L260 295 L279 290 L274 267 L267 267 Q257 248 255 229 Z' },
          ],
          detailLines: [
            { kind: 'line', x1: 86, y1: 238, x2: 73, y2: 286, strokeOpacity: 0.26, strokeWidth: 1 },
            { kind: 'line', x1: 254, y1: 238, x2: 267, y2: 286, strokeOpacity: 0.26, strokeWidth: 1 },
          ],
        },
        {
          regionId: 'det-back-gluteus-medius',
          muscleId: 'gluteus-medius',
          shapes: [
            { kind: 'path', d: 'M128 265 Q148 266 164 271 L163 279 Q142 276 122 294 Q121 278 128 265 Z' },
            { kind: 'path', d: 'M212 265 Q192 266 176 271 L177 279 Q198 276 218 294 Q219 278 212 265 Z' },
          ],
        },
        {
          regionId: 'det-back-gluteus-maximus',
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
          regionId: 'det-back-biceps-femoris',
          muscleId: 'biceps-femoris',
          shapes: [
            { kind: 'path', d: 'M121 322 Q132 329 143 332 Q139 372 141 412 L127 412 Q114 366 121 322 Z' },
            { kind: 'path', d: 'M219 322 Q208 329 197 332 Q201 372 199 412 L213 412 Q226 366 219 322 Z' },
          ],
        },
        {
          regionId: 'det-back-semitendinosus-semimembranosus',
          muscleId: 'semitendinosus-semimembranosus',
          shapes: [
            { kind: 'path', d: 'M146 333 Q157 333 167 330 L158 412 L144 412 Q142 372 146 333 Z' },
            { kind: 'path', d: 'M194 333 Q183 333 173 330 L182 412 L196 412 Q198 372 194 333 Z' },
          ],
        },
        {
          regionId: 'det-back-gastrocnemius',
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
          regionId: 'det-back-soleus',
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
