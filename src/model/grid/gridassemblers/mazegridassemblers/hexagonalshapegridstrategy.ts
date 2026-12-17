import { Coordinate } from '../../../coordinate';
import { stepRight, stepDown } from '../../../vector/vectorcreator';
import { Grid } from '../../grid';
import type { PlacementInfoWithSubdivisions, SegmentedGridCreator } from '../../../typealiases';
import type { GridShapeCreatorStrategy } from './gridshapecreatorstrategy.interface';
import { GridPieceFactory } from '../../gridpieces/gridpiecefactory';



export class HexagonalShapedGridCreatorStrategy implements GridShapeCreatorStrategy {

    constructor(
        private readonly hexagonalGridCreator: SegmentedGridCreator =
            GridPieceFactory.makeGridCreatorByType('hexagonal-grid-piece')
    ) { }

    createSeedGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.hexagonalGridCreator(placementInfo);
    }

    createBranchShapeGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.hexagonalGridCreator({ ...placementInfo, angle: placementInfo.angle - 30 });
    }

    computeInsertionPointForBranchGrid(
        previousGridCenter: Coordinate,
        angle: number,
        gridWidth: number
    ): Coordinate {
        const gridHeight: number = gridWidth * Math.sqrt(3);
        return previousGridCenter.stepToNewCoordinate(
            stepRight(gridHeight / 2)
                .thenTake(stepDown(gridWidth / 2))
                .newRotatedVector(angle)
        );
    }

}