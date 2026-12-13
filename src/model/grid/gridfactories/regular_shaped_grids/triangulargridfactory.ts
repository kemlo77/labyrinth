import { Cell } from '../../../cell/cell';
import { CellCreatorFactory } from '../../../cell/cellcreatorfactory';
import { Grid } from '../../grid';
import { TriangularGridAssembler } from '../../gridassemblers/regular_shape_grid_assemblers/triangulargridassembler';
import type { PlacementInfoWithSubdivisions, RegionCreator } from '../../../typealiases';
import type { RegularShapedGridFactory } from './regularshapedgridfactory.interface';


export class TriangularGridFactory implements RegularShapedGridFactory {

    createGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {

        const equilateralTriangleCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator('equilateral-triangular-cell')

        return new TriangularGridAssembler<Cell>().createGrid(
            placementInfo,
            equilateralTriangleCreator,
            equilateralTriangleCreator
        );
    }

}