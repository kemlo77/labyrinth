import { Coordinate } from '../../../coordinate';
import { stepRight, stepDown } from '../../../vector/vectorcreator';
import { Cell } from '../../../cell/cell';
import { Grid } from '../../grid';
import { RectangularGridProperties } from '../rectangular_grids/rectangulargridproperties';
import { StandardGridFactory } from '../rectangular_grids/standardgridfactory';
import { TriangularGridFactory } from '../regular_shaped_grids/triangulargridfactory';
import type { PlacementInfoWithSubdivisions } from '../../../typealiases';

interface MazeBuildConfig {
    placementInfo: PlacementInfoWithSubdivisions;
    cellSize: number;
    gridOffset: number;
    gridOffsetDistance: number;
    endCell: Cell;
}

interface MazeBuildState {
    cells: Cell[];
    startCell: Cell;
    endCell: Cell;
}

export class TriangularMazeGridFactory {
    private readonly defaultGridOffset = 1;

    constructor(
        private readonly standardGridFactory: StandardGridFactory = new StandardGridFactory(),
        private readonly triangularGridFactory: TriangularGridFactory = new TriangularGridFactory()
    ) { }

    createGrid(placementInfo: PlacementInfoWithSubdivisions): Grid {
        const templateGrid = this.createTemplateMaze(placementInfo.subdivisions, placementInfo.angle);
        const seedGrid = this.createSeedGrid(placementInfo);

        const cellSize: number = placementInfo.size / placementInfo.subdivisions;
        const config: MazeBuildConfig = {
            placementInfo: placementInfo,
            cellSize: cellSize,
            gridOffset: this.defaultGridOffset,
            gridOffsetDistance: this.defaultGridOffset * cellSize,
            endCell: templateGrid.endCell,
        };

        const state: MazeBuildState = {
            cells: [...seedGrid.allCells],
            startCell: seedGrid.startCell,
            endCell: seedGrid.startCell, // Fallback tills endCell nås i trädet
        };

        for (const neighbour of templateGrid.startCell.connectedNeighbours) {
            this.appendGridBranch(
                seedGrid,
                templateGrid.startCell,
                neighbour,
                config,
                state
            );
        }

        return new Grid(state.cells, state.startCell, state.endCell);
    }

    private createTemplateMaze(numberOfEdgeSegments: number, angle: number): Grid {
        const templateGrid = this.triangularGridFactory.createGrid({
            insertionPoint: new Coordinate(0, 0),
            angle: angle,
            subdivisions: numberOfEdgeSegments,
            size: 100 // Arbitrary size for the template grid
        });
        templateGrid.generateMaze();
        return templateGrid;
    }

    private createSeedGrid(
        placementInfo: PlacementInfoWithSubdivisions
    ): Grid {
        return this.triangularGridFactory.createGrid(placementInfo);
    }

    private appendGridBranch(
        previousGrid: Grid,
        previousTemplateCell: Cell,
        currentTemplateCell: Cell,
        buildConfig: MazeBuildConfig,
        state: MazeBuildState
    ): void {
        const directionAngle: number = previousTemplateCell.center.vectorTo(currentTemplateCell.center).direction;
        const insertionPoint: Coordinate = this.computePlacementOnTriangularGrid(
            previousGrid.center,
            directionAngle,
            buildConfig.placementInfo.size
        );

        const currentGrid: Grid = this.createTriangularGrid(
            insertionPoint,
            directionAngle,
            buildConfig
        );
        currentGrid.establishNeighbourRelationsWith(previousGrid);

        if (currentTemplateCell === buildConfig.endCell) {
            state.endCell = currentGrid.topRightCell;
        }

        state.cells.push(...currentGrid.allCells);

        const nextTemplateCells = currentTemplateCell.connectedNeighbours.filter(
            (neighbour) => neighbour !== previousTemplateCell
        );

        for (const nextCell of nextTemplateCells) {
            this.appendGridBranch(
                currentGrid,
                currentTemplateCell,
                nextCell,
                buildConfig,
                state
            );
        }
    }

    private createTriangularGrid(
        gridInsertionPoint: Coordinate,
        angle: number,
        buildConfig: MazeBuildConfig
    ): Grid {

        if (buildConfig.gridOffset > 0) {

            const distancePiece: Grid = this.createDistancePieceGrid(
                gridInsertionPoint,
                angle,
                buildConfig
            );

            const secondInsertionPoint = gridInsertionPoint.stepToNewCoordinate(
                stepRight(buildConfig.gridOffsetDistance)
                    .newRotatedVector(angle)
            );
            const triangleGrid: Grid = this.triangularGridFactory.createGrid({
                insertionPoint: secondInsertionPoint,
                angle: angle + 30,
                subdivisions: buildConfig.placementInfo.subdivisions,
                size: buildConfig.placementInfo.size
            });

            const currentGrid: Grid = distancePiece.mergeWith(triangleGrid);
            currentGrid.center = triangleGrid.center;
            return currentGrid;

        } else {

            const currentGrid: Grid = this.triangularGridFactory.createGrid({
                insertionPoint: gridInsertionPoint,
                angle: angle + 30,
                subdivisions: buildConfig.placementInfo.subdivisions,
                size: buildConfig.placementInfo.size
            });

            return currentGrid;
        }
    }

    private createDistancePieceGrid(insertionPoint: Coordinate, angle: number, buildConfig: MazeBuildConfig): Grid {
        const distancePieceGridProperties = new RectangularGridProperties(
            insertionPoint,
            buildConfig.gridOffset,
            buildConfig.placementInfo.subdivisions,
            buildConfig.cellSize,
            angle
        );
        return this.standardGridFactory.createGrid(distancePieceGridProperties);
    }

    private computePlacementOnTriangularGrid(
        previousGridCenter: Coordinate,
        angle: number,
        gridWidth: number
    ): Coordinate {
        const gridHeight = (gridWidth * Math.sqrt(3)) / 2;
        return previousGridCenter.stepToNewCoordinate(
            stepRight(gridHeight / 3)
                .thenTake(stepDown(gridWidth / 2))
                .newRotatedVector(angle)
        );
    }
}