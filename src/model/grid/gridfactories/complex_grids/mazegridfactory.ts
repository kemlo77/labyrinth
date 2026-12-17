import { Coordinate } from "../../../coordinate";
import type { SegmentedGridCreator } from "../../../typealiases";
import type { Grid } from "../../grid";
import { HexagonalShapedGridCreatorStrategy } from "../../gridassemblers/mazegridassemblers/hexagonalshapegridstrategy";
import { MazeGridAssembler } from "../../gridassemblers/mazegridassemblers/mazegridassembler";
import { SquareShapedGridCreatorStrategy } from "../../gridassemblers/mazegridassemblers/squareshapedgridcreatorstrategy";
import { TriangularShapedGridCreatorStrategy } from "../../gridassemblers/mazegridassemblers/triangularshapedgridcreatorstrategy";
import { GridPieceFactory } from "../../gridpieces/gridpiecefactory";


export class MazeGridFactory {


    createSquareMazeInMazeGrid(insertionPoint: Coordinate, angle: number, numberOfEdgeSegments: number): Grid {
        const squareGridCreator: SegmentedGridCreator =
            GridPieceFactory.makeGridCreatorByType('square-grid-piece');

        const templateGrid = squareGridCreator({
            insertionPoint: new Coordinate(0, 0),
            angle: angle,
            subdivisions: numberOfEdgeSegments,
            size: 100 // Arbitrary size for the template grid
        });
        templateGrid.generateMaze();

        return new MazeGridAssembler(new SquareShapedGridCreatorStrategy())
            .createGrid({
                insertionPoint,
                angle: angle,
                subdivisions: 8,
                size: 65
            },
                templateGrid, 2
            );
    }

    createTriangularMazeInMazeGrid(insertionPoint: Coordinate, angle: number, numberOfEdgeSegments: number): Grid {
        const triangularGridCreator: SegmentedGridCreator =
            GridPieceFactory.makeGridCreatorByType('triangular-grid-piece');

        const templateGrid = triangularGridCreator({
            insertionPoint: new Coordinate(0, 0),
            angle: angle,
            subdivisions: numberOfEdgeSegments,
            size: 100 // Arbitrary size for the template grid
        });
        templateGrid.generateMaze();

        return new MazeGridAssembler(new TriangularShapedGridCreatorStrategy())
            .createGrid({
                insertionPoint,
                angle: 0,
                subdivisions: 8,
                size: 75
            },
                templateGrid, 1
            );
    }

    createHexaTriMazeInMazeGrid(insertionPoint: Coordinate, angle: number, numberOfEdgeSegments: number): Grid {
        const triangularGridCreator: SegmentedGridCreator =
            GridPieceFactory.makeGridCreatorByType('triangular-grid-piece');

        const templateGrid = triangularGridCreator({
            insertionPoint: new Coordinate(0, 0),
            angle: angle,
            subdivisions: numberOfEdgeSegments,
            size: 100 // Arbitrary size for the template grid
        });
        templateGrid.generateMaze();

        return new MazeGridAssembler(new HexagonalShapedGridCreatorStrategy())
            .createGrid({
                insertionPoint,
                angle: 0,
                subdivisions: 5,
                size: 45
            },
                templateGrid, 1
            );
    }

}