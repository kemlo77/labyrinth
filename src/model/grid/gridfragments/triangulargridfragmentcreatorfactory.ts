import { Coordinate } from '../../coordinate';
import { Vector } from '../../vector/vector';
import { stepRight, stepUp, stepInDirection } from '../../vector/vectorcreator';
import { Cell } from '../../cell/cell';
import { CellCreatorFactory } from '../../cell/cellcreatorfactory';
import { Grid } from '../grid';
import type { GridCreator, CellCreator, PlacementInfo } from '../../typealiases';
import { log } from '../../../browserlogger';

export class TriangularGridFragmentCreatorFactory {

    private constructor() {
        throw new Error('This class cannot be instantiated');
    }

    static makeGridCreatorByType(gridFragmentType: string): GridCreator {
        log.debug("GridFragmentCreatorFactory.makeGridCreatorByType called with gridFragmentType: ", gridFragmentType);
        switch (gridFragmentType) {
            case 'single-cell-triangle-grid-fragment':
                return TriangularGridFragmentCreatorFactory.createSingleCellGridFragment;
            case 'kite-triangle-grid-fragment':
                return TriangularGridFragmentCreatorFactory.createKiteGridFragment;
            case 'triakis-triangle-grid-fragment':
                return TriangularGridFragmentCreatorFactory.createTriakisGridFragment;
            case 'half-hexagon-triangle-grid-fragment':
                return TriangularGridFragmentCreatorFactory.createHalfHexagonGridFragment;
            case 'reversed-half-hexagon-triangle-grid-fragment':
                return TriangularGridFragmentCreatorFactory.createReversedHalfHexagonGridFragment;
            default:
                throw new Error('Unknown grid fragment type');
        }
    }

    private static createSingleCellGridFragment(placementInfo: PlacementInfo): Grid {
        const createTriangleCell: CellCreator =
            CellCreatorFactory.makeCellCreator('equilateral-triangular-cell');

        const cell: Cell = createTriangleCell(placementInfo);
        return Grid.fromSingleCell(cell);
    }

    private static createHalfHexagonGridFragment(placementInfo: PlacementInfo): Grid {
        const cellBaseWidth: number = placementInfo.size * 2 / 3;
        const halfHexagonalCellCreator: CellCreator =
            CellCreatorFactory.makeCellCreator('half-hexagonal-cell');

        return TriangularGridFragmentCreatorFactory.createTriangularGridFragment(
            placementInfo,
            cellBaseWidth,
            halfHexagonalCellCreator
        );
    }

    private static createReversedHalfHexagonGridFragment(placementInfo: PlacementInfo): Grid {
        const cellBaseWidth: number = placementInfo.size * 2 / 3;
        const angle = placementInfo.angle;

        const halfHexagonalCellCreator: CellCreator =
            CellCreatorFactory.makeCellCreator('half-hexagonal-cell');

        const { leftCorner, rightCorner, topCorner, gridCenter } =
            TriangularGridFragmentCreatorFactory.calculateTrianglePoints(placementInfo);

        const rightCellInsertionPoint: Coordinate =
            leftCorner.stepToNewCoordinate(stepInDirection(angle, cellBaseWidth / 2));
        const topCellInsertionPoint: Coordinate =
            rightCorner.stepToNewCoordinate(stepInDirection(angle + 120, cellBaseWidth / 2));
        const leftCellInsertionPoint: Coordinate =
            topCorner.stepToNewCoordinate(stepInDirection(angle + 240, cellBaseWidth / 2));

        const rightCell: Cell = halfHexagonalCellCreator({ insertionPoint: rightCellInsertionPoint, angle: angle + 0, size: cellBaseWidth });
        const topCell: Cell = halfHexagonalCellCreator({ insertionPoint: topCellInsertionPoint, angle: angle + 120, size: cellBaseWidth });
        const leftCell: Cell = halfHexagonalCellCreator({ insertionPoint: leftCellInsertionPoint, angle: angle + 240, size: cellBaseWidth });

        TriangularGridFragmentCreatorFactory.establishNeighbourRelationsBetweenCells(rightCell, topCell, leftCell);

        return TriangularGridFragmentCreatorFactory.createGrid(rightCell, topCell, leftCell, gridCenter);

    }


    private static createKiteGridFragment(placementInfo: PlacementInfo): Grid {
        const cellBaseWidth: number = placementInfo.size / 2;
        const kiteCellCreator: CellCreator =
            CellCreatorFactory.makeCellCreator('kite-cell');

        return TriangularGridFragmentCreatorFactory.createTriangularGridFragment(
            placementInfo,
            cellBaseWidth,
            kiteCellCreator
        );
    }

    static triakisTriangleCellCreator: CellCreator =
        CellCreatorFactory.makeCellCreator('triakis-triangle-cell');

    private static createTriakisGridFragment(placementInfo: PlacementInfo): Grid {


        return TriangularGridFragmentCreatorFactory.createTriangularGridFragment(
            placementInfo,
            placementInfo.size,
            TriangularGridFragmentCreatorFactory.triakisTriangleCellCreator
        );
    }

    private static createTriangularGridFragment(placementInfo: PlacementInfo, sideLength: number, cellCreator: CellCreator): Grid {
        const { leftCorner, rightCorner, topCorner, gridCenter } =
            TriangularGridFragmentCreatorFactory.calculateTrianglePoints(placementInfo);
        const angle = placementInfo.angle;

        const leftCell: Cell = cellCreator({ insertionPoint: leftCorner, angle: angle, size: sideLength });
        const rightCell: Cell = cellCreator({ insertionPoint: rightCorner, angle: angle + 120, size: sideLength });
        const topCell: Cell = cellCreator({ insertionPoint: topCorner, angle: angle + 240, size: sideLength });

        TriangularGridFragmentCreatorFactory.establishNeighbourRelationsBetweenCells(leftCell, rightCell, topCell);

        return TriangularGridFragmentCreatorFactory.createGrid(leftCell, rightCell, topCell, gridCenter);
    }

    private static calculateTrianglePoints(placementInfo: PlacementInfo): TrianglePoints {
        const leftCorner: Coordinate = placementInfo.insertionPoint;
        const gridWidth: number = placementInfo.size;
        const gridHeight: number = placementInfo.size * Math.sqrt(3) / 2;
        const angle: number = placementInfo.angle;

        const stepToRightCorner: Vector = stepRight(gridWidth).newRotatedVector(angle);
        const stepToTopCorner: Vector = stepRight(gridWidth / 2).thenTake(stepUp(gridHeight)).newRotatedVector(angle);
        const stepToGridCenter: Vector =
            stepRight(gridWidth / 2).thenTake(stepUp(gridHeight / 3)).newRotatedVector(angle);

        const rightCorner: Coordinate = leftCorner.stepToNewCoordinate(stepToRightCorner);
        const topCorner: Coordinate = leftCorner.stepToNewCoordinate(stepToTopCorner);
        const gridCenter: Coordinate = leftCorner.stepToNewCoordinate(stepToGridCenter);

        return new TrianglePoints(leftCorner, rightCorner, topCorner, gridCenter);
    }

    private static establishNeighbourRelationsBetweenCells(leftCell: Cell, rightCell: Cell, topCell: Cell): void {
        leftCell.establishNeighbourRelationsWith(rightCell);
        rightCell.establishNeighbourRelationsWith(topCell);
        topCell.establishNeighbourRelationsWith(leftCell);
    }

    private static createGrid(firstCell: Cell, secondCell: Cell, thirdCell: Cell, gridCenter: Coordinate): Grid {
        const startCell: Cell = firstCell;
        const endCell: Cell = thirdCell;
        const cells: Cell[] = [firstCell, secondCell, thirdCell];
        return new Grid(cells, startCell, endCell, gridCenter);
    }

}

class TrianglePoints {
    constructor(
        public readonly leftCorner: Coordinate,
        public readonly rightCorner: Coordinate,
        public readonly topCorner: Coordinate,
        public readonly gridCenter: Coordinate
    ) {
        //
    }
}