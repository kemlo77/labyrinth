import { Coordinate } from '../../../coordinate';
import { Vector } from '../../../vector/vector';
import { stepRight, stepUp } from '../../../vector/vectorcreator';
import { Cell } from '../../../cell/cell';
import { Grid } from '../../grid';
import type { Region } from '../../region';
import type { PlacementInfoWithSubdivisions, RegionCreator } from '../../../typealiases';
import { GridAssembler } from '../gridassembler';

export class SquareGridAssembler<T extends Region<T>> extends GridAssembler<T> {

    createGrid(
        placementInfo: PlacementInfoWithSubdivisions,
        squareCreator: RegionCreator<T>
    ): Grid {
        const regionGrid: T[][] = this.createRegionMatrix(placementInfo, squareCreator);
        this.establishNeighbourRelationsInMatrix(regionGrid);

        const cells: Cell[] = regionGrid.flatMap(row => row.map(region => region.getCells())).flat();
        const startCell: Cell = cells[0];
        const endCell: Cell = cells[cells.length - 1];

        const center: Coordinate = this.calculateGridCenter(placementInfo);

        return new Grid(cells, startCell, endCell, center);
    }



    private createRegionMatrix(
        placementInfo: PlacementInfoWithSubdivisions,
        squareCreator: RegionCreator<T>
    ): T[][] {
        const sideLength: number = placementInfo.size / placementInfo.subdivisions;
        const columnStep: Vector = stepRight(sideLength).newRotatedVector(placementInfo.angle);
        const rowStep: Vector = stepUp(sideLength).newRotatedVector(placementInfo.angle);
        const firstRegionInsertionPoint: Coordinate = placementInfo.insertionPoint;

        const regionColumns: T[][] = [];
        const segmentsPerSide: number = placementInfo.subdivisions;
        for (let columnIndex: number = 0; columnIndex < segmentsPerSide; columnIndex++) {
            const columnStartCenter: Coordinate =
                firstRegionInsertionPoint.stepToNewCoordinate(columnStep.times(columnIndex));
            const regionSequence: T[] =
                this.createSequenceOfRegions(
                    { insertionPoint: columnStartCenter, angle: placementInfo.angle, size: sideLength },
                    rowStep,
                    segmentsPerSide,
                    squareCreator
                );
            regionColumns.push(regionSequence);
        }

        return regionColumns;
    }

    private calculateGridCenter(placementInfo: PlacementInfoWithSubdivisions): Coordinate {
        const angle: number = placementInfo.angle;
        const regionWidth: number = placementInfo.size / placementInfo.subdivisions;
        const gridSideWidth: number = placementInfo.subdivisions * regionWidth;
        const insertionPoint: Coordinate = placementInfo.insertionPoint;
        const stepToGridCenter: Vector = stepRight(gridSideWidth / 2)
            .thenTake(stepUp(gridSideWidth / 2))
            .newRotatedVector(angle);

        return insertionPoint.stepToNewCoordinate(stepToGridCenter);
    }

    private establishNeighbourRelationsInMatrix(regionMatrix: T[][]): void {
        this.establishNeighbourRelationsInRows(regionMatrix);
        this.establishNeighbourRelationsInColumns(regionMatrix);
    }


}