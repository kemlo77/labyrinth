import { Coordinate } from '../../../coordinate';
import { stepRight, stepDown } from '../../../vector/vectorcreator';
import { Grid } from '../../grid';
import type { PlacementInfoWithSubdivisions } from '../../../typealiases';
import type { GridShapeCreatorStrategy } from './gridshapecreatorstrategy.interface';
import { LargeHexagonGridFactory } from '../../gridfactories/regular_shaped_grids/largehexagongridfactory';



export class HexagonalShapedGridCreatorStrategy implements GridShapeCreatorStrategy {

    constructor(
        private readonly hexagonalGridFactory: LargeHexagonGridFactory = new LargeHexagonGridFactory()
    ) { }

    createSeedGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.hexagonalGridFactory.createGrid(placementInfo);
    }

    createBranchShapeGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.hexagonalGridFactory.createGrid({ ...placementInfo, angle: placementInfo.angle - 30 });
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