import { Coordinate } from '../../../coordinate';
import { Vector } from '../../../vector/vector';
import { stepInDirection, stepRight } from '../../../vector/vectorcreator';
import { Cell } from '../../../cell/cell';
import { CellCreatorFactory } from '../../../cell/cellcreatorfactory';
import type { CellCreator, PlacementInfoWithSubdivisions } from '../../../typealiases';
import { Grid } from '../../grid';
import { GridAssembler } from '../../gridassemblers/gridassembler';
import type { RegularShapedGridFactory } from './regularshapedgridfactory.interface';


export class RhomboidGridFactory extends GridAssembler<Cell> implements RegularShapedGridFactory {

    createGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const cellGrid: Cell[][] = this.createCellMatrix(placementInfo);
        this.establishNeighbourRelationsInGrid(cellGrid);
        const startCell: Cell = cellGrid[0][0];
        const endCell: Cell = cellGrid[cellGrid.length - 1][cellGrid[0].length - 1];
        const cells: Cell[] = cellGrid.flat();
        return new Grid(cells, startCell, endCell);
    }

    private createCellMatrix(placementInfo: PlacementInfoWithSubdivisions): Cell[][] {
        const cellWidth: number = placementInfo.size / placementInfo.subdivisions;
        const segmentsPerSide: number = placementInfo.subdivisions;
        const angle: number = placementInfo.angle;
        const firstCellInsertionPoint: Coordinate = placementInfo.insertionPoint;

        const columnStep: Vector = stepRight(cellWidth).newRotatedVector(angle);
        const rowStep: Vector = stepInDirection(60, cellWidth).newRotatedVector(angle);

        const rhombusCellCreator: CellCreator =
            CellCreatorFactory.makeCellCreator('rhombus-cell');


        const cellColumns: Cell[][] = [];
        for (let columnIndex: number = 0; columnIndex < segmentsPerSide; columnIndex++) {
            const columnInsertionPoint: Coordinate =
                firstCellInsertionPoint.stepToNewCoordinate(columnStep.times(columnIndex));
            const cellSequence: Cell[] =
                this.createSequenceOfRegions(
                    { insertionPoint: columnInsertionPoint, angle: angle, size: cellWidth },
                    rowStep,
                    segmentsPerSide,
                    rhombusCellCreator
                );
            cellColumns.push(cellSequence);
        }

        return cellColumns;
    }

    private establishNeighbourRelationsInGrid(grid: Cell[][]): void {
        this.establishNeighbourRelationsInRows(grid);
        this.establishNeighbourRelationsInColumns(grid);
    }

}
