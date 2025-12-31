export interface WorkspaceDataModel {
    name: string;
    description: string;
    link: string;
    icon: string;
    allowRoles?: string[]
}

export const workspaceData: WorkspaceDataModel[] = [
    {
        name: "Workspace 1",
        description: "Description for Workspace 1",
        link: "/workspace/1",
        icon: "icon-1",
        allowRoles: ["admin", "user"]
    },
    {
        name: "Workspace 2",
        description: "Description for Workspace 2",
        link: "/workspace/2",
        icon: "icon-2",
        allowRoles: ["admin"]
    },
    {
        name: "Workspace 3",
        description: "Description for Workspace 3",
        link: "/workspace/3",
        icon: "icon-3",
        allowRoles: ["user"]
    }
]