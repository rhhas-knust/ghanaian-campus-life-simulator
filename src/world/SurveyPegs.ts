/**
 * The surveyors' pegs on the football field (`SURVEY_PEG_LINES`): a timber
 * stake every few metres, a band of red tape near the top, and a string line
 * between neighbours.
 *
 * Built from palette keys the campus already uses (timber, barrier red, road
 * white), so the pegs join existing batches and add no draw call. They are
 * ankle-high and have no collider: players can step over them, as anyone on
 * the field does.
 */

import { SURVEY_PEG_LINES, planPoint } from '../config/campusLayout';
import type { WorldBuildContext } from './context';

const PEG_HEIGHT = 0.55;
const STRING_HEIGHT = 0.32;

export function buildSurveyPegs(context: WorldBuildContext): void {
  const { shapes } = context;
  for (const line of SURVEY_PEG_LINES) {
    const [x0, z0] = planPoint(line.from);
    const [x1, z1] = planPoint(line.to);
    const steps = Math.max(1, line.count - 1);
    // Rotation that turns a box's local Z onto the line, for the string.
    const heading = (Math.atan2(x1 - x0, z1 - z0) * 180) / Math.PI;
    const spacing = Math.hypot(x1 - x0, z1 - z0) / steps;
    for (let index = 0; index < line.count; index += 1) {
      const t = index / steps;
      const x = x0 + (x1 - x0) * t;
      const z = z0 + (z1 - z0) * t;
      shapes.boxAt('woodWarm', [x, z], 0, [0.05, PEG_HEIGHT, 0.05], heading);
      shapes.boxAt('barrierStripe', [x, z], PEG_HEIGHT - 0.14, [0.065, 0.07, 0.065], heading);
      if (index < steps) {
        const midX = x + ((x1 - x0) / steps) * 0.5;
        const midZ = z + ((z1 - z0) / steps) * 0.5;
        shapes.boxAt('roadMarking', [midX, midZ], STRING_HEIGHT, [0.008, 0.008, spacing], heading);
      }
    }
  }
}
