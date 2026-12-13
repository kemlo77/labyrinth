import { Grid } from './grid';
import { HexagonsGridFactory } from './gridfactories/rectangular_grids/hexagonsgridfactory';
import { OctagonsGridFactory } from './gridfactories/rectangular_grids/octagonsgridfactory';
import { StandardGridFactory } from './gridfactories/rectangular_grids/standardgridfactory';
import { DiagonalSquaresGridFactory } from './gridfactories/rectangular_grids/diagonalsquaresgridfactory';
import { TrianglesGridFactory } from './gridfactories/rectangular_grids/trianglesgridfactory';
import { RunningBondGridFactory } from './gridfactories/rectangular_grids/runningbondgridfactory';
import { Coordinate } from '../coordinate';
import { RectangularGridProperties } from './gridfactories/rectangular_grids/rectangulargridproperties';
import { SwedishFlagGridFactory } from './gridfactories/complex_grids/swedishflaggridfactory';
import { ComplexGridProperties } from './gridfactories/complex_grids/complexgridproperties';
import { TriangularGridFactory }
    from './gridfactories/regular_shaped_grids/triangulargridfactory';
import { SquareGridFactory } from './gridfactories/regular_shaped_grids/squaregridfactory';
import { LargeHexagonGridFactory } from './gridfactories/regular_shaped_grids/largehexagongridfactory';
import { stepRight } from '../vector/vectorcreator';
import { RhomboidGridFactory } from './gridfactories/regular_shaped_grids/rhomboidgridfactory';
import { StarGridFactory } from './gridfactories/complex_grids/stargridfactory';
import { SierpinskiTriangleGridFactory } from './gridfactories/complex_grids/sierpinskitrianglegridfactory';
import { SierpinskySquareGridFactory } from './gridfactories/complex_grids/sierpinskysquaregridfactory';
import { TrailGridFactory } from './gridfactories/complex_grids/trailgridfactory';
import { TiltedTrailGridFactory } from './gridfactories/complex_grids/tiltedtrailgridfactory';
import { GridFragmentCreatorFactory } from './gridfragments/gridfragmentcreatorfactory';
import type { SegmentedCellCreator, GridCreator, CellCreator, PlacementInfoWithSubdivisions } from '../typealiases';
import { SegmentedCellCreatorFactory } from '../cell/segmentedcellcreatorfactory';
import type { Cell } from '../cell/cell';
import { CellCreatorFactory } from '../cell/cellcreatorfactory';
import { MazeGridAssembler } from './gridassemblers/mazegridassemblers/mazegridassembler';
import { SquareShapedGridCreatorStrategy } from './gridassemblers/mazegridassemblers/squareshapedgridcreatorstrategy';
import { TriangularShapedGridCreatorStrategy } from './gridassemblers/mazegridassemblers/triangularshapedgridcreatorstrategy';
import { MazeGridFactory } from './gridfactories/complex_grids/mazegridfactory';

export class GridSupplier {

    private constructor() {
        throw new Error('This class cannot be instantiated');
    }

    static getGrid(gridType: string): Grid {

        const insertionPoint: Coordinate = new Coordinate(15, 15);
        const testInsertionPoint: Coordinate = new Coordinate(0, 0);

        if (gridType === 'test-grid') {
            const gridProperties: RectangularGridProperties =
                new RectangularGridProperties(testInsertionPoint, 3, 3, 10);
            return new StandardGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'test-cell') {
            const cellCreator: CellCreator = CellCreatorFactory
                .makeCellCreator('bottom-half-hexagonal-cell');
            const cell: Cell = cellCreator({
                insertionPoint: new Coordinate(300, 200),
                angle: 20,
                size: 200
            });
            return Grid.fromSingleCell(cell);
        }

        if (gridType === 'test-segmented-cell') {
            const cellCreator: SegmentedCellCreator = SegmentedCellCreatorFactory
                .makeSegmentedCellCreator('square');
            const cell: Cell = cellCreator({
                insertionPoint: new Coordinate(100, 200),
                angle: 20,
                size: 200,
                subdivisions: 3
            });
            return Grid.fromSingleCell(cell);
        }

        if (gridType === 'test-grid-fragment') {
            const createGridFragment: GridCreator =
                GridFragmentCreatorFactory.makeGridCreatorByType('triakis-triangle-grid-fragment');
            return createGridFragment({ insertionPoint: insertionPoint, angle: 0, size: 200 });
        }

        if (gridType === 'triangular') {
            return new TriangularGridFactory().createGrid({
                insertionPoint: insertionPoint,
                angle: 0,
                subdivisions: 24,
                size: 720
            });
        }

        if (gridType === 'square') {
            return new SquareGridFactory().createGrid({
                insertionPoint: insertionPoint,
                angle: 0,
                subdivisions: 20,
                size: 600
            });
        }



        if (gridType === 'hexagonal') {
            const gridPlacementInfo: PlacementInfoWithSubdivisions =
                this.getLargeHexagonPlacementInfo(insertionPoint);
            return new LargeHexagonGridFactory()
                .createGridWithNamedCellElements(gridPlacementInfo, 'equilateral-triangular-cell');
        }

        if (gridType === 'triakisHexagonal') {
            const gridPlacementInfo: PlacementInfoWithSubdivisions = this.getLargeHexagonPlacementInfo(insertionPoint);
            return new LargeHexagonGridFactory()
                .createGridWithNamedGridElements(gridPlacementInfo, 'triakis-triangle-grid-fragment');
        }

        if (gridType === 'kiteHexagonal') {
            const gridPlacementInfo: PlacementInfoWithSubdivisions = this.getLargeHexagonPlacementInfo(insertionPoint);
            return new LargeHexagonGridFactory()
                .createGridWithNamedGridElements(gridPlacementInfo, 'kite-triangle-grid-fragment');
        }
        if (gridType === 'halfHexagonsInHexagon') {
            const gridPlacementInfo: PlacementInfoWithSubdivisions = this.getLargeHexagonPlacementInfo(insertionPoint);
            return new LargeHexagonGridFactory()
                .createGridWithNamedGridElements(gridPlacementInfo, 'reversed-half-hexagon-triangle-grid-fragment');
        }

        if (gridType === 'alternateHalfHexagonsInHexagon') {
            const gridPlacementInfo: PlacementInfoWithSubdivisions = this.getLargeHexagonPlacementInfo(insertionPoint);
            return new LargeHexagonGridFactory()
                .createGridWithNamedGridElements(
                    gridPlacementInfo,
                    'reversed-half-hexagon-triangle-grid-fragment',
                    'half-hexagon-triangle-grid-fragment'
                );
        }

        if (gridType === 'rhomboid') {
            return new RhomboidGridFactory().createGrid({
                insertionPoint: insertionPoint,
                size: 650,
                subdivisions: 21,
                angle: 0
            });
        }


        if (gridType === 'standard') {
            const gridProperties: RectangularGridProperties = this.getRectangularGridProperties(insertionPoint);
            return new StandardGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'runningBond') {
            const gridProperties: RectangularGridProperties = this.getRectangularGridProperties(insertionPoint);
            return new RunningBondGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'hexagons') {
            const gridProperties: RectangularGridProperties =
                new RectangularGridProperties(insertionPoint, 40, 21, 30, 0);
            return new HexagonsGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'triangles') {
            const gridProperties: RectangularGridProperties = this.getRectangularGridProperties(insertionPoint);
            return new TrianglesGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'octagons') {
            const gridProperties: RectangularGridProperties = this.getRectangularGridProperties(insertionPoint);
            return new OctagonsGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'diagonalSquares') {
            const gridProperties: RectangularGridProperties = this.getRectangularGridProperties(insertionPoint);
            return new DiagonalSquaresGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'swedishFlag') {
            const gridProperties: ComplexGridProperties = new ComplexGridProperties(insertionPoint, 20, 0);
            return new SwedishFlagGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'starGrid') {
            const adjustedInsertionPoint: Coordinate = new Coordinate(320, 320);
            const gridProperties: ComplexGridProperties = new ComplexGridProperties(adjustedInsertionPoint, 20);
            return new StarGridFactory().createGrid(gridProperties);
        }

        if (gridType === 'sierpinskiTriangle') {
            return new SierpinskiTriangleGridFactory().createGrid(insertionPoint, 6, 730);
        }

        if (gridType === 'sierpinskySquare') {
            return new SierpinskySquareGridFactory().createGrid(insertionPoint, 4, 630);
        }

        if (gridType === 'squareMazeInMaze') {
            //TODO:
            const angle: number = 0;
            const numberOfEdgeSegments: number = 8;
            return new MazeGridFactory().createSquareMazeInMazeGrid(insertionPoint, angle, numberOfEdgeSegments);

        }

        if (gridType === 'triangularMazeInMaze') {
            const angle: number = 0;
            const numberOfEdgeSegments: number = 8;
            return new MazeGridFactory().createTriangularMazeInMazeGrid(insertionPoint, angle, numberOfEdgeSegments);
        }

        if (gridType === 'spiralMaze') {
            return new TrailGridFactory().createSpiralGrid(insertionPoint, 8, 5, 12, 1, 10);
        }

        if (gridType === 'waveMaze') {
            return new TrailGridFactory().createWaveGrid(insertionPoint, 11, 7, 8, 1, 10);
        }

        if (gridType === 'tiltedSpiralMaze') {
            return new TiltedTrailGridFactory().createSpiralGrid(insertionPoint, 11, 7, 6, 1, 13);
        }


        throw new Error('Invalid grid type');

    }

    private static getRectangularGridProperties(insertionPoint: Coordinate): RectangularGridProperties {
        const horizontalSegments: number = 34;
        const verticalSegments: number = 21;
        const cellWidth: number = 30;
        return new RectangularGridProperties(insertionPoint, horizontalSegments, verticalSegments, cellWidth);
    }

    private static getLargeHexagonPlacementInfo(insertionPoint: Coordinate): PlacementInfoWithSubdivisions {
        const numberOfEdgeSegments: number = 9;
        const lengthOfEdgeSegments: number = 40;
        const adjustedInsertionPoint: Coordinate =
            insertionPoint.stepToNewCoordinate(stepRight(numberOfEdgeSegments * lengthOfEdgeSegments / 2));
        return {
            insertionPoint: adjustedInsertionPoint,
            angle: 0,
            subdivisions: numberOfEdgeSegments,
            size: lengthOfEdgeSegments
        };
    }
}
