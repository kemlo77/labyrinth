import { Cell } from '../../../cell/cell';
import { CellCreatorFactory } from '../../../cell/cellcreatorfactory';
import { Grid } from '../../grid';
import { SquareGridAssembler } from '../../gridassemblers/regular_shape_grid_assemblers/squaregridassembler';
import type { CellCreator, PlacementInfoWithSubdivisions } from '../../../typealiases';
import type { RegularShapedGridFactory } from './regularshapedgridfactory.interface';


export class SquareGridFactory implements RegularShapedGridFactory {

    createGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {

        const createSquareCell: CellCreator = CellCreatorFactory.makeCellCreator('square-cell');

        return new SquareGridAssembler<Cell>().createGrid(placementInfo, createSquareCell);
    }

}