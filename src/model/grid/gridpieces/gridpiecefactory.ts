import { log } from "../../../browserlogger";
import type { Cell } from "../../cell/cell";
import { CellCreatorFactory } from "../../cell/cellcreatorfactory";
import type { PlacementInfoWithSubdivisions, RegionCreator, SegmentedGridCreator } from "../../typealiases";
import type { Grid } from "../grid";
import { HexagonGridAssembler } from "../gridassemblers/regular_shape_grid_assemblers/hexagongridassembler";
import { RhomboidGridAssembler } from "../gridassemblers/regular_shape_grid_assemblers/rhomboidgridassembler";
import { SquareGridAssembler } from "../gridassemblers/regular_shape_grid_assemblers/squaregridassembler";
import { TriangularGridAssembler } from "../gridassemblers/regular_shape_grid_assemblers/triangulargridassembler";
import { SquareGridFragmentCreatorFactory } from "../gridfragments/squaregridfragmentcreatorfactory";
import { TriangularGridFragmentCreatorFactory } from "../gridfragments/triangulargridfragmentcreatorfactory";

export class GridPieceFactory {

    private constructor() {
        throw new Error('This class cannot be instantiated');
    }

    static makeGridCreatorByType(gridFragmentType: string): SegmentedGridCreator {
        log.debug("GridPieceFactory.makeGridCreatorByType called with gridFragmentType: ", gridFragmentType);
        switch (gridFragmentType) {
            case 'triangular-grid-piece':
                return GridPieceFactory.createTriangularGridFragment;
            case 'square-grid-piece':
                return GridPieceFactory.createSquareGrid;
            case 'alternating-square-grid-piece':
                return GridPieceFactory.createAlternatingSquareGrid;
            case 'experimental-square-grid-piece':
                return GridPieceFactory.createExperimentalSquareGrid;
            case 'rhomboid-grid-piece':
                return GridPieceFactory.createRhomboidGrid;
            case 'hexagonal-grid-piece':
                return GridPieceFactory.createHexagonalGrid;
            case 'triakis-hexagonal-grid-piece':
                return GridPieceFactory.createTriakisHexagonalGrid;
            default:
                throw new Error('Unknown grid piece type');
        }
    }

    private static createTriangularGridFragment(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const equilateralTriangleCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator('equilateral-triangular-cell')

        return new TriangularGridAssembler<Cell>().createGrid(
            placementInfo,
            equilateralTriangleCreator,
            equilateralTriangleCreator
        );
    }

    private static createSquareGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const squareCellCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator('square-cell');

        return new SquareGridAssembler<Cell>().createGrid(
            placementInfo,
            squareCellCreator
        );
    }

    private static createAlternatingSquareGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const squareGridCreator1: RegionCreator<Grid> =
            SquareGridFragmentCreatorFactory.makeGridCreatorByType('diagonal-divided-square-grid-fragment');
        const squareGridCreator2: RegionCreator<Grid> =
            SquareGridFragmentCreatorFactory.makeGridCreatorByType('alternate-diagonal-divided-square-grid-fragment');

        return new SquareGridAssembler<Grid>().createGrid(
            placementInfo,
            squareGridCreator1,
            squareGridCreator2
        );
    }

    private static createExperimentalSquareGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const squareGridCreator1: RegionCreator<Grid> =
            SquareGridFragmentCreatorFactory.makeGridCreatorByType('inner-square-square-grid-fragment');
        const squareGridCreator2: RegionCreator<Grid> =
            SquareGridFragmentCreatorFactory.makeGridCreatorByType('single-cell-square-grid-fragment');

        return new SquareGridAssembler<Grid>().createGrid(
            placementInfo,
            squareGridCreator1,
            squareGridCreator2
        );
    }

    private static createRhomboidGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const rhombusCellCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator('rhombus-cell');

        return new RhomboidGridAssembler<Cell>().createGrid(
            placementInfo,
            rhombusCellCreator
        );
    }

    private static createHexagonalGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const triangleCreator: RegionCreator<Cell> =
            CellCreatorFactory.makeCellCreator('equilateral-triangular-cell');

        return new HexagonGridAssembler<Cell>().createGrid(
            placementInfo,
            triangleCreator,
            triangleCreator
        );
    }

    private static createTriakisHexagonalGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const triangleCreator: RegionCreator<Grid> =
            TriangularGridFragmentCreatorFactory.makeGridCreatorByType('triakis-triangle-grid-fragment');

        return new HexagonGridAssembler<Grid>().createGrid(
            placementInfo,
            triangleCreator,
            triangleCreator
        );
    }

}