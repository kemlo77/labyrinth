import { Coordinate } from '../../../coordinate';
import { stepRight } from '../../../vector/vectorcreator';
import { Cell } from '../../../cell/cell';
import { Grid } from '../../grid';
import { RectangularGridProperties } from '../../gridfactories/rectangular_grids/rectangulargridproperties';
import { StandardGridFactory } from '../../gridfactories/rectangular_grids/standardgridfactory';
import type { PlacementInfoWithSubdivisions } from '../../../typealiases';
import type { GridShapeCreatorStrategy } from './gridshapecreatorstrategy.interface';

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

export class MazeGridAssembler {

    constructor(
        private shapeStrategy: GridShapeCreatorStrategy,
        private readonly standardGridFactory: StandardGridFactory = new StandardGridFactory(),
    ) { }

    setStrategy(strategy: GridShapeCreatorStrategy): void {
        this.shapeStrategy = strategy;
    }

    createGrid(placementInfo: PlacementInfoWithSubdivisions, templateGrid: Grid, gridOffset: number): Grid {
        const seedGrid = this.shapeStrategy.createSeedGrid(placementInfo);

        const cellSize: number = placementInfo.size / placementInfo.subdivisions;
        const config: MazeBuildConfig = {
            placementInfo: placementInfo,
            cellSize: cellSize,
            gridOffset: gridOffset,
            gridOffsetDistance: gridOffset * cellSize,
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

    private appendGridBranch(
        previousGrid: Grid,
        previousTemplateCell: Cell,
        currentTemplateCell: Cell,
        buildConfig: MazeBuildConfig,
        state: MazeBuildState
    ): void {
        const directionAngle: number = previousTemplateCell.center.vectorTo(currentTemplateCell.center).direction;
        const insertionPoint: Coordinate = this.shapeStrategy.computeInsertionPointForBranchGrid(
            previousGrid.center,
            directionAngle,
            buildConfig.placementInfo.size
        );


        const currentGrid: Grid = this.createBranchGrid(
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

    private createBranchGrid(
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

            const shapedGrid: Grid = this.shapeStrategy.createBranchShapeGrid({
                insertionPoint: secondInsertionPoint,
                angle: angle,
                subdivisions: buildConfig.placementInfo.subdivisions,
                size: buildConfig.placementInfo.size
            });

            const currentGrid: Grid = distancePiece.mergeWith(shapedGrid);
            currentGrid.center = shapedGrid.center;
            return currentGrid;

        } else {

            const currentGrid: Grid = this.shapeStrategy.createBranchShapeGrid({
                insertionPoint: gridInsertionPoint,
                angle: angle,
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


}