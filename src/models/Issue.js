export default class Issue {
    constructor( id, assignee, createdOn, lastUpdated, project, description, summary, priority, status, createdBy, sprint, storyPoint, tags, type ) {
        this.id = id;
        this.assignee = assignee;
        this.createdOn = createdOn;
        this.lastUpdated = lastUpdated;
        this.project = project;
        this.description = description;
        this.summary = summary;
        this.priority = priority;
        this.status = status;
        this.createdBy = createdBy;
        this.sprint = sprint;
        this.storyPoint = storyPoint;
        this.tags = tags;
        this.type = type;
    } 
}