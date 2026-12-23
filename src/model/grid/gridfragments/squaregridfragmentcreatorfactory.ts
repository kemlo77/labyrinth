import { Coordinate } from '../../coordinate';
import { Vector } from '../../vector/vector';
import { stepRight, stepUp, stepInDirection } from '../../vector/vectorcreator';
import { Cell } from '../../cell/cell';
import { CellCreatorFactory } from '../../cell/cellcreatorfactory';
import { Grid } from '../grid';
import type { GridCreator, CellCreator, PlacementInfo } from '../../typealiases';
import { log } from '../../../browserlogger';

export class SquareGridFragmentCreatorFactory {

    private constructor() {
        throw new Error('This class cannot be instantiated');
    }

    static makeGridCreatorByType(gridFragmentType: string): GridCreator {
        log.debug("GridFragmentCreatorFactory.makeGridCreatorByType called with gridFragmentType: ", gridFragmentType);
        switch (gridFragmentType) {
            case 'single-cell-square-grid-fragment':
                return SquareGridFragmentCreatorFactory.createSingleCellGridFragment;
            case 'diagonal-divided-square-grid-fragment':
                return SquareGridFragmentCreatorFactory.createDiagonalDividedSquareGridFragment;
            case 'cross-divided-square-grid-fragment':
                return SquareGridFragmentCreatorFactory.createCrossDividedSquareGridFragment;
            case 'alternate-diagonal-divided-square-grid-fragment':
                return SquareGridFragmentCreatorFactory.createAlternateDiagonalDividedSquareGridFragment;
            case 'inner-square-square-grid-fragment':
                return SquareGridFragmentCreatorFactory.createInnerSquareSquareGridFragment;
            default:
                throw new Error('Unknown grid fragment type');
        }
    }

    private static createSingleCellGridFragment(placementInfo: PlacementInfo): Grid {
        const createSquareCell: CellCreator =
            CellCreatorFactory.makeCellCreator('square-cell');

        const cell: Cell = createSquareCell(placementInfo);
        return Grid.fromSingleCell(cell);
    }

    private static createCrossDividedSquareGridFragment(placementInfo: PlacementInfo): Grid {
        const createTriangleCell: CellCreator =
            CellCreatorFactory.makeCellCreator('isosceles-right-triangular-cell');

        const { lowerLeftCorner, lowerRightCorner, topLeftCorner, topRightCorner, gridCenter } =
            SquareGridFragmentCreatorFactory.calculateSquarePoints(placementInfo);
        const angle = placementInfo.angle;
        const size = placementInfo.size / Math.SQRT2;

        const bottomCell: Cell = createTriangleCell({ insertionPoint: gridCenter, angle: angle + 225, size: size });
        const rightCell: Cell = createTriangleCell({ insertionPoint: gridCenter, angle: angle + 315, size: size });
        const topCell: Cell = createTriangleCell({ insertionPoint: gridCenter, angle: angle + 45, size: size });
        const leftCell: Cell = createTriangleCell({ insertionPoint: gridCenter, angle: angle + 135, size: size });

        bottomCell.establishNeighbourRelationsWith(rightCell);
        rightCell.establishNeighbourRelationsWith(topCell);
        topCell.establishNeighbourRelationsWith(leftCell);
        leftCell.establishNeighbourRelationsWith(bottomCell);

        return new Grid([bottomCell, rightCell, topCell, leftCell], bottomCell, topCell, gridCenter);
    }

    private static createDiagonalDividedSquareGridFragment(placementInfo: PlacementInfo): Grid {
        const createTriangleCell: CellCreator =
            CellCreatorFactory.makeCellCreator('isosceles-right-triangular-cell');

        const { lowerLeftCorner, lowerRightCorner, topLeftCorner, topRightCorner, gridCenter } =
            SquareGridFragmentCreatorFactory.calculateSquarePoints(placementInfo);
        const angle = placementInfo.angle;

        const bottomCell: Cell = createTriangleCell({ insertionPoint: lowerLeftCorner, angle: angle, size: placementInfo.size });
        const topCell: Cell = createTriangleCell({ insertionPoint: topRightCorner, angle: angle + 180, size: placementInfo.size });

        bottomCell.establishNeighbourRelationsWith(topCell);

        return new Grid([bottomCell, topCell], bottomCell, topCell, gridCenter);
    }

    private static createAlternateDiagonalDividedSquareGridFragment(placementInfo: PlacementInfo): Grid {
        const createTriangleCell: CellCreator =
            CellCreatorFactory.makeCellCreator('isosceles-right-triangular-cell');

        const { lowerLeftCorner, lowerRightCorner, topLeftCorner, topRightCorner, gridCenter } =
            SquareGridFragmentCreatorFactory.calculateSquarePoints(placementInfo);
        const angle = placementInfo.angle;

        const bottomCell: Cell = createTriangleCell({ insertionPoint: lowerRightCorner, angle: angle + 90, size: placementInfo.size });
        const topCell: Cell = createTriangleCell({ insertionPoint: topLeftCorner, angle: angle + 270, size: placementInfo.size });

        bottomCell.establishNeighbourRelationsWith(topCell);

        return new Grid([bottomCell, topCell], bottomCell, topCell, gridCenter);
    }

    private static createInnerSquareSquareGridFragment(placementInfo: PlacementInfo): Grid {
        //TODO: variant med fyrkant i mitten och en utan
        const createSquareCell: CellCreator =
            CellCreatorFactory.makeCellCreator('square-cell');
        const createTrapezoid: CellCreator =
            CellCreatorFactory.makeCellCreator('trapezoid-part-octagon-cell');
        const angle = placementInfo.angle;
        const size = placementInfo.size;

        const { lowerLeftCorner, lowerRightCorner, topLeftCorner, topRightCorner, gridCenter } =
            SquareGridFragmentCreatorFactory.calculateSquarePoints(placementInfo);

        const bottomCell: Cell = createTrapezoid({ insertionPoint: lowerLeftCorner, angle: angle, size: size });
        const rightCell: Cell = createTrapezoid({ insertionPoint: lowerRightCorner, angle: angle + 90, size: size });
        const topCell: Cell = createTrapezoid({ insertionPoint: topRightCorner, angle: angle + 180, size: size });
        const leftCell: Cell = createTrapezoid({ insertionPoint: topLeftCorner, angle: angle + 270, size: size });

        bottomCell.establishNeighbourRelationsWith(rightCell);
        rightCell.establishNeighbourRelationsWith(topCell);
        topCell.establishNeighbourRelationsWith(leftCell);
        leftCell.establishNeighbourRelationsWith(bottomCell);

        return new Grid([bottomCell, rightCell, topCell, leftCell], bottomCell, topCell, gridCenter);

    }

    // private static createHalfHexagonGridFragment(placementInfo: PlacementInfo): Grid {
    //     const cellBaseWidth: number = placementInfo.size * 2 / 3;
    //     const halfHexagonalCellCreator: CellCreator =
    //         CellCreatorFactory.makeCellCreator('half-hexagonal-cell');

    //     return SquareGridFragmentCreatorFactory.createSquareGridFragment(
    //         placementInfo,
    //         cellBaseWidth,
    //         halfHexagonalCellCreator
    //     );
    // }


    // private static createKiteGridFragment(placementInfo: PlacementInfo): Grid {
    //     const cellBaseWidth: number = placementInfo.size / 2;
    //     const kiteCellCreator: CellCreator =
    //         CellCreatorFactory.makeCellCreator('kite-cell');

    //     return TriangularGridFragmentCreatorFactory.createTriangularGridFragment(
    //         placementInfo,
    //         cellBaseWidth,
    //         kiteCellCreator
    //     );
    // }

    // static triakisTriangleCellCreator: CellCreator =
    //     CellCreatorFactory.makeCellCreator('triakis-triangle-cell');

    // private static createTriakisGridFragment(placementInfo: PlacementInfo): Grid {


    //     return TriangularGridFragmentCreatorFactory.createTriangularGridFragment(
    //         placementInfo,
    //         placementInfo.size,
    //         TriangularGridFragmentCreatorFactory.triakisTriangleCellCreator
    //     );
    // }

    // private static createSquareGridFragment(placementInfo: PlacementInfo, sideLength: number, cellCreator: CellCreator): Grid {
    //     const { lowerLeftCorner, lowerRightCorner, topLeftCorner, topRightCorner, gridCenter } =
    //         SquareGridFragmentCreatorFactory.calculateSquarePoints(placementInfo);
    //     const angle = placementInfo.angle;

    //     const leftCell: Cell = cellCreator({ insertionPoint: lowerLeftCorner, angle: angle, size: sideLength });
    //     const rightCell: Cell = cellCreator({ insertionPoint: lowerRightCorner, angle: angle + 90, size: sideLength });
    //     const topCell: Cell = cellCreator({ insertionPoint: topLeftCorner, angle: angle + 180, size: sideLength });

    //     SquareGridFragmentCreatorFactory.establishNeighbourRelationsBetweenCells(leftCell, rightCell, topCell);

    //     return SquareGridFragmentCreatorFactory.createGrid(leftCell, rightCell, topCell, gridCenter);
    // }

    private static calculateSquarePoints(placementInfo: PlacementInfo): SquarePoints {
        const lowerLeftCorner: Coordinate = placementInfo.insertionPoint;
        const gridWidth: number = placementInfo.size;
        const gridHeight: number = placementInfo.size;
        const angle: number = placementInfo.angle;

        const stepToLowerRightCorner: Vector = stepRight(gridWidth).newRotatedVector(angle);
        const stepToTopRightCorner: Vector = stepRight(gridWidth)
            .thenTake(stepUp(gridHeight)).newRotatedVector(angle);
        const stepToTopLeftCorner: Vector = stepUp(gridHeight).newRotatedVector(angle);
        const stepToGridCenter: Vector =
            stepRight(gridWidth / 2).thenTake(stepUp(gridHeight / 2)).newRotatedVector(angle);

        const lowerRightCorner: Coordinate = lowerLeftCorner.stepToNewCoordinate(stepToLowerRightCorner);
        const topRightCorner: Coordinate = lowerLeftCorner.stepToNewCoordinate(stepToTopRightCorner);
        const topLeftCorner: Coordinate = lowerLeftCorner.stepToNewCoordinate(stepToTopLeftCorner);
        const gridCenter: Coordinate = lowerLeftCorner.stepToNewCoordinate(stepToGridCenter);

        return new SquarePoints(lowerLeftCorner, lowerRightCorner, topLeftCorner, topRightCorner, gridCenter);
    }

    // private static establishNeighbourRelationsBetweenCells(leftCell: Cell, rightCell: Cell, topCell: Cell): void {
    //     leftCell.establishNeighbourRelationsWith(rightCell);
    //     rightCell.establishNeighbourRelationsWith(topCell);
    //     topCell.establishNeighbourRelationsWith(leftCell);
    // }

    // private static createGrid(firstCell: Cell, secondCell: Cell, thirdCell: Cell, gridCenter: Coordinate): Grid {
    //     const startCell: Cell = firstCell;
    //     const endCell: Cell = thirdCell;
    //     const cells: Cell[] = [firstCell, secondCell, thirdCell];
    //     return new Grid(cells, startCell, endCell, gridCenter);
    // }

}

class SquarePoints {
    constructor(
        public readonly lowerLeftCorner: Coordinate,
        public readonly lowerRightCorner: Coordinate,
        public readonly topLeftCorner: Coordinate,
        public readonly topRightCorner: Coordinate,
        public readonly gridCenter: Coordinate
    ) {
        //
    }
}