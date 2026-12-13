import { Coordinate } from '../../../coordinate';
import { Grid } from '../../grid';
import type { PlacementInfoWithSubdivisions } from '../../../typealiases';

export interface GridShapeCreatorStrategy {
    createSeedGrid(placementInfo: PlacementInfoWithSubdivisions): Grid;

    createBranchShapeGrid(placementInfo: PlacementInfoWithSubdivisions): Grid;

    computeInsertionPointForBranchGrid(
        previousGridCenter: Coordinate,
        angle: number,
        gridWidth: number
    ): Coordinate;

}