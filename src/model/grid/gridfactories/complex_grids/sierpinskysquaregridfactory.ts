import { Coordinate } from '../../../coordinate';
import { Cell } from '../../../cell/cell';
import { Grid } from '../../grid';
import { SegmentedCellCreatorFactory } from '../../../cell/segmentedcellcreatorfactory';
import { stepRight, stepUp } from '../../../vector/vectorcreator';
import type { SegmentedCellCreator, SimpleGridCreator } from '../../../typealiases';

export class SierpinskySquareGridFactory {

    createGrid(
        insertionPoint: Coordinate,
        numberOfIterations: number,
        sideLength: number,
        angle: number = 0
    ): Grid {
        return this.createSierpinskiSquare(insertionPoint, sideLength, numberOfIterations, angle);
    }

    private createSierpinskiSquare(
        insertionPoint: Coordinate,
        sideLength: number,
        iterations: number,
        angle: number): Grid {

        const createSquareCell: SegmentedCellCreator =
            SegmentedCellCreatorFactory.makeSegmentedCellCreator('square');

        if (iterations === 0) {
            const cell: Cell = createSquareCell({
                insertionPoint,
                angle,
                size: sideLength,
                subdivisions: 1
            });
            return Grid.fromSingleCell(cell);
        }

        type SubCoordinateGetter = (up: number, right: number) => Coordinate;
        const getSubCoordinate: SubCoordinateGetter = (up, right) =>
            insertionPoint.stepToNewCoordinate(
                stepUp(sideLength / 3).times(up)
                    .thenTake(stepRight(sideLength / 3).times(right))
                    .newRotatedVector(angle)
            );


        const createSubdivision: SimpleGridCreator = (newInsertionPoint: Coordinate) => {
            return this.createSierpinskiSquare(
                newInsertionPoint,
                sideLength / 3,
                iterations - 1,
                angle
            );
        };

        const createMiddle: SimpleGridCreator = (newInsertionPoint: Coordinate) => {
            const middleCell: Cell = createSquareCell({
                insertionPoint: newInsertionPoint,
                angle: angle,
                size: sideLength / 3,
                subdivisions: Math.pow(3, iterations - 1)
            });
            return Grid.fromSingleCell(middleCell);
        };


        const bottomLeft: Grid = createSubdivision(getSubCoordinate(0, 0));
        const bottomCenter: Grid = createSubdivision(getSubCoordinate(0, 1));
        const bottomRight: Grid = createSubdivision(getSubCoordinate(0, 2));

        const middleLeft: Grid = createSubdivision(getSubCoordinate(1, 0));
        const middleCenter: Grid = createMiddle(getSubCoordinate(1, 1));
        const middleRight: Grid = createSubdivision(getSubCoordinate(1, 2));

        const topLeft: Grid = createSubdivision(getSubCoordinate(2, 0));
        const topCenter: Grid = createSubdivision(getSubCoordinate(2, 1));
        const topRight: Grid = createSubdivision(getSubCoordinate(2, 2));


        const bottomRow: Grid = bottomLeft.mergeWith(bottomCenter).mergeWith(bottomRight);
        const middleRow: Grid = middleLeft.mergeWith(middleCenter).mergeWith(middleRight);
        const topRow: Grid = topLeft.mergeWith(topCenter).mergeWith(topRight);

        return bottomRow.mergeWith(middleRow).mergeWith(topRow);
    }

}
