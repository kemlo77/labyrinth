import './style.css';
import mazeTypesConfig from './mazetypes.json';
import { Controller } from './controller';
import { Model } from './model/model';
import { View } from './view/view';
import { CanvasPainter } from './view/canvaspainter';

interface MazeTypeOption {
    value: string;
    label: string;
}

interface MazeTypeGroup {
    label: string;
    options: MazeTypeOption[];
}

interface MazeTypesConfig {
    defaultValue: string;
    groups: MazeTypeGroup[];
    standalone: MazeTypeOption[];
}

function createRadioOption(option: MazeTypeOption, name: string, checked: boolean): DocumentFragment {
    const fragment = document.createDocumentFragment();

    const input = document.createElement('input');
    input.type = 'radio';
    input.id = option.value;
    input.name = name;
    input.value = option.value;
    input.checked = checked;

    const label = document.createElement('label');
    label.htmlFor = option.value;
    label.textContent = option.label;

    fragment.append(input, label, document.createElement('br'));
    return fragment;
}

function renderMazeTypeRadios(form: HTMLFormElement, config: MazeTypesConfig, selectedValue: string): void {
    form.replaceChildren();

    for (const group of config.groups) {
        form.append(document.createTextNode(`${group.label}: `), document.createElement('br'));

        for (const option of group.options) {
            form.append(createRadioOption(option, 'mazeType', option.value === selectedValue));
        }

        form.append(document.createElement('br'));
    }

    for (const option of config.standalone) {
        form.append(createRadioOption(option, 'mazeType', option.value === selectedValue));
    }
}

const canvasElement: HTMLCanvasElement = document.getElementById('myCanvas') as HTMLCanvasElement;
const generateButton: HTMLButtonElement = document.getElementById('generateButton') as HTMLButtonElement;
const simplifyButton: HTMLButtonElement = document.getElementById('simplifyButton') as HTMLButtonElement;
const showSolutionCheckbox: HTMLInputElement = document.getElementById('solutionTrailCheckbox') as HTMLInputElement;
const mazeTypeForm: HTMLFormElement = document.getElementById('mazeTypeForm') as HTMLFormElement;

const mazeRadiobuttonConfig = mazeTypesConfig as MazeTypesConfig;
const initialGridType = mazeRadiobuttonConfig.defaultValue || 'standard';
renderMazeTypeRadios(mazeTypeForm, mazeRadiobuttonConfig, initialGridType);

const mazeTypeRadioButtons: NodeListOf<HTMLInputElement> = mazeTypeForm.querySelectorAll('input[name="mazeType"]');

const model: Model = new Model();
const canvasPainter: CanvasPainter = new CanvasPainter(canvasElement);
const view: View = new View(canvasPainter, model);
const controller: Controller = new Controller(model, view);
controller.changeGridType(initialGridType);

generateButton.addEventListener('click', () => controller.generateLabyrinth());

simplifyButton.addEventListener('click', () => model.reduceSomeComplexity());

showSolutionCheckbox.addEventListener('change', () => {
    if (showSolutionCheckbox.checked) {
        controller.showSolution();
    } else {
        controller.hideSolution();
    }
});

mazeTypeRadioButtons.forEach(radioButton => {
    radioButton.addEventListener('change', () => {
        if (radioButton.checked) {
            controller.changeGridType(radioButton.value);
        }
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'g' || event.key === 'G') {
        controller.generateLabyrinth();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 's' || event.key === 'S') {
        model.reduceSomeComplexity();
    }
});