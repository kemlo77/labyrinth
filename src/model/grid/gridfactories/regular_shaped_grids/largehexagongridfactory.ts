import { Cell } from '../../../cell/cell';
import { CellCreatorFactory } from '../../../cell/cellcreatorfactory';
import { Grid } from '../../grid';
import { HexagonGridAssembler } from '../../gridassemblers/regular_shape_grid_assemblers/hexagongridassembler';
import type { PlacementInfoWithSubdivisions, RegionCreator } from '../../../typealiases';
import { GridFragmentCreatorFactory } from '../../gridfragments/gridfragmentcreatorfactory';
import type { RegularShapedGridFactory } from './regularshapedgridfactory.interface';

export class LargeHexagonGridFactory implements RegularShapedGridFactory {

    createGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {

        const triangleWithPointyTopCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator('equilateral-triangular-cell');
        const triangleWithPointyBottomCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator('equilateral-triangular-cell');

        return new HexagonGridAssembler<Cell>().createGrid(
            placementInfo,
            triangleWithPointyTopCreator,
            triangleWithPointyBottomCreator
        );
    }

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
            GridFragmentCreatorFactory.makeGridCreatorByType(pointyTopTriangle)

        const triangleWithPointyBottomCreator: RegionCreator<Grid> =
            GridFragmentCreatorFactory.makeGridCreatorByType(pointyBottomTriangle)

        return new HexagonGridAssembler<Grid>().createGrid(
            placementInfo,
            triangleWithPointyTopCreator,
            triangleWithPointyBottomCreator
        );
    }

}