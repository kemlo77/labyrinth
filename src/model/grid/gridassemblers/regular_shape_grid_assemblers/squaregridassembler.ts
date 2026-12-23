import { Coordinate } from '../../../coordinate';
import { stepRight, stepUp } from '../../../vector/vectorcreator';
import { Grid } from '../../grid';
import type { Region } from '../../region';
import type { PlacementInfoWithSubdivisions, RegionCreator, SimpleRegionCreator } from '../../../typealiases';
import { RectangularGridAssembler } from './rectangulargridassembler';

export class SquareGridAssembler<T extends Region<T>> {

    createGrid(
        placementInfo: PlacementInfoWithSubdivisions,
        squareRegionCreator1: RegionCreator<T>,
        squareRegionCreator2?: RegionCreator<T>
    ): Grid {

        if (!squareRegionCreator2) {
            squareRegionCreator2 = squareRegionCreator1;
        }
        const sideLength: number = placementInfo.size / placementInfo.subdivisions;

        //todo snygga till
        const simpleSquareRegionCreator1: SimpleRegionCreator<T> = (insertionPoint: Coordinate) => {
            return squareRegionCreator1({
                insertionPoint: insertionPoint,
                angle: placementInfo.angle,
                size: sideLength
            });
        }

        const simpleSquareRegionCreator2: SimpleRegionCreator<T> = (insertionPoint: Coordinate) => {
            return squareRegionCreator2({
                insertionPoint: insertionPoint,
                angle: placementInfo.angle,
                size: sideLength
            });
        }

        const rectangularGridAssembler: RectangularGridAssembler<T> = new RectangularGridAssembler<T>();

        return rectangularGridAssembler.createGrid(
            placementInfo.insertionPoint,
            stepRight(sideLength).newRotatedVector(placementInfo.angle),
            stepUp(sideLength).newRotatedVector(placementInfo.angle),
            placementInfo.subdivisions,
            placementInfo.subdivisions,
            simpleSquareRegionCreator1,
            simpleSquareRegionCreator2
        );

    }

}