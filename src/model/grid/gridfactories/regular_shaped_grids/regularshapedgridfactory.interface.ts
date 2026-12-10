import { Grid } from '../../grid';
import type { PlacementInfoWithSubdivisions } from '../../../typealiases';

export interface RegularShapedGridFactory {
    createGrid(placementInfo: PlacementInfoWithSubdivisions): Grid;
}