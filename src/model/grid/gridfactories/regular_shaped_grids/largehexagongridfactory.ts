import { Cell } from '../../../cell/cell';
import { CellCreatorFactory } from '../../../cell/cellcreatorfactory';
import { Grid } from '../../grid';
import { HexagonGridAssembler } from '../../gridassemblers/regular_shape_grid_assemblers/hexagongridassembler';
import type { PlacementInfoWithSubdivisions, RegionCreator } from '../../../typealiases';
import { TriangularGridFragmentCreatorFactory } from '../../gridfragments/triangulargridfragmentcreatorfactory';

export class LargeHexagonGridFactory {

    //TODO: Vad ska jag göra med den här klassen? 
    // Allt den gör är att anropa en GridAssembler

    createGridWithNamedCellElements(placementInfo: PlacementInfoWithSubdivisions,
        pointyTopTriangle: string, pointyBottomTriangle?: string): Grid {
        if (!pointyBottomTriangle) {
            pointyBottomTriangle = pointyTopTriangle;
        }

        const triangleWithPointyTopCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator(pointyTopTriangle);
        const triangleWithPointyBottomCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator(pointyBottomTriangle);

        return new HexagonGridAssembler<Cell>().createGrid(
            placementInfo,
            triangleWithPointyTopCreator,
            triangleWithPointyBottomCreator
        );
    }

    createGridWithNamedGridElements(placementInfo: PlacementInfoWithSubdivisions,
        pointyTopTriangle: string, pointyBottomTriangle?: string): Grid {
        if (!pointyBottomTriangle) {
            pointyBottomTriangle = pointyTopTriangle;
        }

        const triangleWithPointyTopCreator: RegionCreator<Grid> =
            TriangularGridFragmentCreatorFactory.makeGridCreatorByType(pointyTopTriangle)

        const triangleWithPointyBottomCreator: RegionCreator<Grid> =
            TriangularGridFragmentCreatorFactory.makeGridCreatorByType(pointyBottomTriangle)

        return new HexagonGridAssembler<Grid>().createGrid(
            placementInfo,
            triangleWithPointyTopCreator,
            triangleWithPointyBottomCreator
        );
    }

}