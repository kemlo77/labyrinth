import { Coordinate } from '../../../coordinate';
import { Vector } from '../../../vector/vector';
import { stepInDirection, stepRight } from '../../../vector/vectorcreator';
import { Cell } from '../../../cell/cell';
import type { PlacementInfoWithSubdivisions, RegionCreator } from '../../../typealiases';
import { Grid } from '../../grid';
import { GridAssembler } from '../gridassembler';
import type { Region } from '../../region';


export class RhomboidGridAssembler<T extends Region<T>> extends GridAssembler<T> {

    createGrid(
        placementInfo: PlacementInfoWithSubdivisions,
        rhombusCreator: RegionCreator<T>
    ): Grid {
        const regionGrid: T[][] = this.createRegionMatrix(placementInfo, rhombusCreator);
        this.establishNeighbourRelationsInGrid(regionGrid);

        const cells: Cell[] = regionGrid.flatMap(row => row.map(region => region.getCells())).flat();
        const startCell: Cell = cells[0];
        const endCell: Cell = cells[cells.length - 1];

        const center: Coordinate = this.calculateGridCenter(placementInfo);

        return new Grid(cells, startCell, endCell, center);
    }



    private createRegionMatrix(
        placementInfo: PlacementInfoWithSubdivisions,
        rhombusCreator: RegionCreator<T>
    ): T[][] {
        const sideLength: number = placementInfo.size / placementInfo.subdivisions;
        const columnStep: Vector = stepRight(sideLength).newRotatedVector(placementInfo.angle);
        const rowStep: Vector = stepInDirection(60, sideLength).newRotatedVector(placementInfo.angle);
        const firstRegionInsertionPoint: Coordinate = placementInfo.insertionPoint;

        const regionColumns: T[][] = [];
        const segmentsPerSide: number = placementInfo.subdivisions;
        for (let columnIndex: number = 0; columnIndex < segmentsPerSide; columnIndex++) {
            const columnInsertionPoint: Coordinate =
                firstRegionInsertionPoint.stepToNewCoordinate(columnStep.times(columnIndex));
            const regionSequence: T[] =
                this.createSequenceOfRegions(
                    { insertionPoint: columnInsertionPoint, angle: placementInfo.angle, size: sideLength },
                    rowStep,
                    segmentsPerSide,
                    rhombusCreator
                );
            regionColumns.push(regionSequence);
        }

        return regionColumns;
    }

    private calculateGridCenter(placementInfo: PlacementInfoWithSubdivisions): Coordinate {
        console.log('Calculating grid center for rhomboid grid... TODO: Implement this method properly.');
        return new Coordinate(0, 0); // Placeholder implementation
    }

    private establishNeighbourRelationsInGrid(regionMatrix: T[][]): void {
        this.establishNeighbourRelationsInRows(regionMatrix);
        this.establishNeighbourRelationsInColumns(regionMatrix);
    }

}
