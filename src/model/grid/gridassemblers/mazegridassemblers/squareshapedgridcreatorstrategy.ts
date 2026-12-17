import { Coordinate } from '../../../coordinate';
import { stepRight, stepDown } from '../../../vector/vectorcreator';
import { Grid } from '../../grid';
import type { PlacementInfoWithSubdivisions, SegmentedGridCreator } from '../../../typealiases';
import type { GridShapeCreatorStrategy } from './gridshapecreatorstrategy.interface';
import { GridPieceFactory } from '../../gridpieces/gridpiecefactory';


export class SquareShapedGridCreatorStrategy implements GridShapeCreatorStrategy {

    constructor(
        private readonly squareGridCreator: SegmentedGridCreator = 
            GridPieceFactory.makeGridCreatorByType('square-grid-piece')
    ) { }

    createSeedGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.squareGridCreator(placementInfo);
    }

    createBranchShapeGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.squareGridCreator(placementInfo);
    }

    computeInsertionPointForBranchGrid(
        previousGridCenter: Coordinate,
        angle: number,
        gridWidth: number
    ): Coordinate {
        return previousGridCenter.stepToNewCoordinate(
            stepRight(gridWidth / 2)
                .thenTake(stepDown(gridWidth / 2))
                .newRotatedVector(angle)
        );
    }
}