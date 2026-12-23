import type { Cell } from "../../../cell/cell";
import type { Coordinate } from "../../../coordinate";
import type { SimpleRegionCreator } from "../../../typealiases";
import type { Vector } from "../../../vector/vector";
import { Grid } from "../../grid";
import type { Region } from "../../region";
import { GridAssembler } from "../gridassembler";

export class RectangularGridAssembler<T extends Region<T>> extends GridAssembler<T> {

    createGrid(
        insertionPoint: Coordinate,
        rowStep: Vector,
        columnStep: Vector,
        numberOforizontalEdgeSegments: number,
        numberOfVerticalEdgeSegments: number,
        regionCreator1: SimpleRegionCreator<T>,
        regionCreator2: SimpleRegionCreator<T>
    ): Grid {
        const regionMatrix: T[][] = this.createRegionMatrix(
            insertionPoint,
            columnStep,
            rowStep,
            numberOforizontalEdgeSegments,
            numberOfVerticalEdgeSegments,
            regionCreator1,
            regionCreator2
        );
        this.establishNeighbourRelationsInMatrix(regionMatrix);

        const cells: Cell[] = regionMatrix.flatMap(row => row.map(region => region.getCells())).flat();
        const startCell: Cell = cells[0];
        const endCell: Cell = cells[cells.length - 1];

        const center: Coordinate = this.calculateGridCenter(
            insertionPoint,
            rowStep,
            columnStep,
            numberOforizontalEdgeSegments,
            numberOfVerticalEdgeSegments
        );

        return new Grid(cells, startCell, endCell, center);

    }



    private createRegionMatrix(
        regionInsertionPoint: Coordinate,
        rowStep: Vector,
        columnStep: Vector,
        numberOforizontalEdgeSegments: number,
        numberOfVerticalEdgeSegments: number,
        regionCreator1: SimpleRegionCreator<T>,
        regionCreator2: SimpleRegionCreator<T>
    ): T[][] {
        const regionColumns: T[][] = [];
        for (let columnIndex: number = 0; columnIndex < numberOforizontalEdgeSegments; columnIndex++) {
            const columnStartCenter: Coordinate =
                regionInsertionPoint.stepToNewCoordinate(columnStep.times(columnIndex));
            //TODO: snygga till
            if (columnIndex % 2 == 0) {
                const regionSequence: T[] =
                    this.createSequenceOfAlternatingRegions(
                        columnStartCenter,
                        rowStep,
                        numberOfVerticalEdgeSegments,
                        regionCreator1,
                        regionCreator2
                    );
                regionColumns.push(regionSequence);
            } else {
                const regionSequence: T[] =
                    this.createSequenceOfAlternatingRegions(
                        columnStartCenter,
                        rowStep,
                        numberOfVerticalEdgeSegments,
                        regionCreator2,
                        regionCreator1
                    );
                regionColumns.push(regionSequence);
            }

        }

        return regionColumns;
    }



    private calculateGridCenter(
        insertionPoint: Coordinate,
        rowStep: Vector,
        columnStep: Vector,
        numberOforizontalEdgeSegments: number,
        numberOfVerticalEdgeSegments: number
    ): Coordinate {
        return insertionPoint.stepToNewCoordinate(columnStep.times(numberOforizontalEdgeSegments / 2))
            .stepToNewCoordinate(rowStep.times(numberOfVerticalEdgeSegments / 2));

    }

    private establishNeighbourRelationsInMatrix(regionMatrix: T[][]): void {
        this.establishNeighbourRelationsInRows(regionMatrix);
        this.establishNeighbourRelationsInColumns(regionMatrix);
    }



}