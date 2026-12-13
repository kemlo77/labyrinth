import { Coordinate } from '../../../coordinate';
import { stepRight, stepDown } from '../../../vector/vectorcreator';
import { Grid } from '../../grid';
import { SquareGridFactory } from '../../gridfactories/regular_shaped_grids/squaregridfactory';
import type { PlacementInfoWithSubdivisions } from '../../../typealiases';
import type { GridShapeCreatorStrategy } from './gridshapecreatorstrategy.interface';


export class SquareShapedGridCreatorStrategy implements GridShapeCreatorStrategy {

    constructor(
        private readonly squareGridFactory: SquareGridFactory = new SquareGridFactory()
    ) { }

    createSeedGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.squareGridFactory.createGrid(placementInfo);
    }

    createBranchShapeGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.squareGridFactory.createGrid(placementInfo);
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