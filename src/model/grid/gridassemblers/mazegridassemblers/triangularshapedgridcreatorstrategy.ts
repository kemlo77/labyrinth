import { Coordinate } from '../../../coordinate';
import { stepRight, stepDown } from '../../../vector/vectorcreator';
import { Grid } from '../../grid';
import { TriangularGridFactory } from '../../gridfactories/regular_shaped_grids/triangulargridfactory';
import type { PlacementInfoWithSubdivisions } from '../../../typealiases';
import type { GridShapeCreatorStrategy } from './gridshapecreatorstrategy.interface';



export class TriangularShapedGridCreatorStrategy implements GridShapeCreatorStrategy {

    constructor(
        private readonly triangularGridFactory: TriangularGridFactory = new TriangularGridFactory()
    ) { }

    createSeedGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.triangularGridFactory.createGrid(placementInfo);
    }

    createBranchShapeGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.triangularGridFactory.createGrid({ ...placementInfo, angle: placementInfo.angle + 30 });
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