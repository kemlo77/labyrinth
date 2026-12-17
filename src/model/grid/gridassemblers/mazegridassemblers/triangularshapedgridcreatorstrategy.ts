import { Coordinate } from '../../../coordinate';
import { stepRight, stepDown } from '../../../vector/vectorcreator';
import { Grid } from '../../grid';
import type { PlacementInfoWithSubdivisions, SegmentedGridCreator } from '../../../typealiases';
import type { GridShapeCreatorStrategy } from './gridshapecreatorstrategy.interface';
import { GridPieceFactory } from '../../gridpieces/gridpiecefactory';



export class TriangularShapedGridCreatorStrategy implements GridShapeCreatorStrategy {

    constructor(
        private readonly triangularGridCreator: SegmentedGridCreator =
            GridPieceFactory.makeGridCreatorByType('triangular-grid-piece')
    ) { }

    createSeedGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.triangularGridCreator(placementInfo);
    }

    createBranchShapeGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.triangularGridCreator({ ...placementInfo, angle: placementInfo.angle + 30 });
    }

    computeInsertionPointForBranchGrid(
        previousGridCenter: Coordinate,
        angle: number,
        gridWidth: number
    ): Coordinate {
        const gridHeight = (gridWidth * Math.sqrt(3)) / 2;
        return previousGridCenter.stepToNewCoordinate(
            stepRight(gridHeight / 3)
                .thenTake(stepDown(gridWidth / 2))
                .newRotatedVector(angle)
        );
    }

}