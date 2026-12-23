import { Coordinate } from '../../../coordinate';
import { Vector } from '../../../vector/vector';
import { stepInDirection, stepRight } from '../../../vector/vectorcreator';
import { Cell } from '../../../cell/cell';
import type { PlacementInfoWithSubdivisions, RegionCreator, SimpleRegionCreator } from '../../../typealiases';
import { Grid } from '../../grid';
import { GridAssembler } from '../gridassembler';
import type { Region } from '../../region';
import { RectangularGridAssembler } from './rectangulargridassembler';


export class RhomboidGridAssembler<T extends Region<T>> extends GridAssembler<T> {

    createGrid(
        placementInfo: PlacementInfoWithSubdivisions,
        rhombusCreator: RegionCreator<T>
    ): Grid {
        const sideLength: number = placementInfo.size / placementInfo.subdivisions;

        const simpleRhombusRegionCreator: SimpleRegionCreator<T> = (insertionPoint: Coordinate) => {
            return rhombusCreator({
                insertionPoint: insertionPoint,
                angle: placementInfo.angle,
                size: sideLength
            });
        }

        const rectangularGridAssembler: RectangularGridAssembler<T> = new RectangularGridAssembler<T>();

        return rectangularGridAssembler.createGrid(
            placementInfo.insertionPoint,
            stepRight(sideLength).newRotatedVector(placementInfo.angle),
            stepInDirection(60, sideLength).newRotatedVector(placementInfo.angle),
            placementInfo.subdivisions,
            placementInfo.subdivisions,
            simpleRhombusRegionCreator,
            simpleRhombusRegionCreator
        );

    }

}
