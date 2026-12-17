import { Coordinate } from '../../../coordinate';
import type { PlacementInfoWithSubdivisions, SegmentedGridCreator } from '../../../typealiases';
import { Grid } from '../../grid';
import { GridPieceFactory } from '../../gridpieces/gridpiecefactory';
import type { ComplexGridFactory } from './complexgridfactory.interface';
import { ComplexGridProperties } from './complexgridproperties';

export class StarGridFactory implements ComplexGridFactory {

    createGrid(gridProperties: ComplexGridProperties): Grid {
        const cellWidth: number = gridProperties.lengthOfEdgeSegments;
        const segmentsPerSide: number = 9;
        const insertionPoint: Coordinate = gridProperties.insertionPoint;

        const placementInfoTemplate: PlacementInfoWithSubdivisions = {
            insertionPoint: insertionPoint,
            size: cellWidth * segmentsPerSide,
            subdivisions: segmentsPerSide,
            angle: 0
        };

        const grid1: Grid = this.createRhombusGrid({ ...placementInfoTemplate, angle: 0 });
        const grid2: Grid = this.createRhombusGrid({ ...placementInfoTemplate, angle: 60 });
        const grid3: Grid = this.createRhombusGrid({ ...placementInfoTemplate, angle: 120 });
        const grid4: Grid = this.createRhombusGrid({ ...placementInfoTemplate, angle: 180 });
        const grid5: Grid = this.createRhombusGrid({ ...placementInfoTemplate, angle: 240 });
        const grid6: Grid = this.createRhombusGrid({ ...placementInfoTemplate, angle: 300 });

        return grid1.mergeWith(grid2).mergeWith(grid3).mergeWith(grid4).mergeWith(grid5).mergeWith(grid6);
    }

    private createRhombusGrid(
        placementInfo: PlacementInfoWithSubdivisions,
    ): Grid {
        const rhomboidGridCreator: SegmentedGridCreator =
            GridPieceFactory.makeGridCreatorByType('rhomboid-grid-piece');
        return rhomboidGridCreator(placementInfo);
    }
}
