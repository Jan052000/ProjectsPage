/**
 * Class to order attributes of projects
 */
class Project {

    /**
     * Possible statuses for project
     * @readonly
     */
    static ProjectStatuses = Object.freeze(
        {
            PRIVATE: "Privat",
            PUBLIC: "Öffentlich"
        }
    );

    /**
     * Creates a new Project
     * @param {String} projectTitle Title of the Project
     * @param {String} projectDescription Short description
     * @param {String} projectLink Link to project
     * @param {Project.ProjectStatuses | (typeof Project.ProjectStatuses)[keyof typeof Project.ProjectStatuses]} projectStatus Availability of project
     * @param {String} projectLanguages Languages used in project
     * @param {String} projectFrameworks Frameworks used in project
     */
    constructor(projectTitle, projectDescription, projectLink, projectStatus, projectLanguages, projectFrameworks) {
        this.projectTitle = projectTitle;
        this.projectDescription = projectDescription;
        this.projectLink = projectLink;
        this.projectStatus = projectStatus;
        this.projectLanguages = projectLanguages;
        this.projectFrameworks = projectFrameworks;
    }
}

class ProjectList extends HTMLElement {

    /**
     * Id for the wrapping div
     */
    projectArea = "projectArea";

    /**
     * Internal buffer for project list
     * @type {Project[]}
     */
    _projectList;
    get projectList() { return this._projectList };
    /**
     * Sets project list and generates content
     * @param {Project[]} newValue 
     */
    set projectList(newValue) {
        if (!(newValue instanceof Array))
            newValue = JSON.parse(newValue);
        if (!newValue)
            return;
        while (this.projectAreaElement.lastElementChild) {
            this.projectAreaElement.removeChild(this.projectAreaElement.lastElementChild);
        }
        for (let i = 0; i < newValue.length; i++) {
            const newProject = new ProjectElement();
            newProject.setAttribute(ProjectElement.projectTitleName, newValue[i].projectTitle);
            newProject.setAttribute(ProjectElement.projectDescription, newValue[i].projectDescription);
            newProject.setAttribute(ProjectElement.projectLink, newValue[i].projectLink);
            newProject.setAttribute(ProjectElement.projectStatus, newValue[i].projectStatus);
            newProject.setAttribute(ProjectElement.projectLanguages, newValue[i].projectLanguages);
            newProject.setAttribute(ProjectElement.projectFrameworks, newValue[i].projectFrameworks);
            this.projectAreaElement.appendChild(newProject);
        }
        this._projectList = newValue;
    }

    template = document.createElement("template");
    templateContent = `
    <link rel="stylesheet" href="./Elements/ProjectList/styles.css">
    <link rel="stylesheet" href="global.css">
    <div id="${this.projectArea}">
    </div>
    `;

    constructor() {
        super();
        this.template.innerHTML = this.templateContent;
        const shadow = this.attachShadow({ mode: "open" });
        shadow.append(this.template.content.cloneNode(true));
        this.projectAreaElement = shadow.querySelector(`#${this.projectArea}`);
    }
}

window.customElements.define("project-list", ProjectList);