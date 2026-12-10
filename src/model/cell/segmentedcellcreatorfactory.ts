import { Coordinate } from '../coordinate';
import { stepRight, stepUp, stepInDirection, stepLeft } from '../vector/vectorcreator';
import { Cell } from './cell';
import { CellBuilder } from './cellbuilder';
import type { PlacementInfoWithSubdivisions, SegmentedCellCreator } from '../typealiases';

export class SegmentedCellCreatorFactory {

    private constructor() {
        throw new Error('This class cannot be instantiated');
    }

    static makeSegmentedCellCreator(
        type: string,
    ): SegmentedCellCreator {
        switch (type) {
            case 'triangular': return SegmentedCellCreatorFactory.createSegmentedTriangleCell;
            case 'square': return SegmentedCellCreatorFactory.createSegmentedSquareCell;
            default: throw new Error('Unknown cell type');
        }
    }

    private static createSegmentedSquareCell(
        placementInfo: PlacementInfoWithSubdivisions
    ): Cell {
        const center: Coordinate = placementInfo.insertionPoint.stepToNewCoordinate(
            stepRight(placementInfo.size / 2).thenTake(stepUp(placementInfo.size / 2))
        );

        return new CellBuilder().setStartingPoint(placementInfo.insertionPoint)
            .addStepToNextVertice(stepRight(placementInfo.size))
            .addStepToNextVertice(stepUp(placementInfo.size))
            .addStepToNextVertice(stepLeft(placementInfo.size))
            .numberOfSubdivisionsPerSegment(placementInfo.subdivisions)
            .defineCenter(center)
            .rotateAroundStartingPoint(placementInfo.angle)
            .build();
    }

    private static createSegmentedTriangleCell(
        placementInfo: PlacementInfoWithSubdivisions
    ): Cell {
        const triangleHeight: number = placementInfo.size * Math.sqrt(3) / 2;
        const center: Coordinate = placementInfo.insertionPoint
            .stepToNewCoordinate(stepRight(placementInfo.size / 2).thenTake(stepUp(triangleHeight / 3)));

        return new CellBuilder().setStartingPoint(placementInfo.insertionPoint)
            .addStepToNextVertice(stepRight(placementInfo.size))
            .addStepToNextVertice(stepInDirection(120, placementInfo.size))
            .numberOfSubdivisionsPerSegment(placementInfo.subdivisions)
            .defineCenter(center)
            .rotateAroundStartingPoint(placementInfo.angle)
            .build();
    }
}