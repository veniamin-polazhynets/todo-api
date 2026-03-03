export interface Task {
    id: number;
    text: string;
    isDone: boolean;
    userId: number;
}

export interface TaskArray {
    data: Task[];
    meta: {
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
}

export interface QueryTaskDao {
    page: number;
    pageSize: number;
}

export interface CreateTaskDao {
    text: string;
    isDone: boolean;
    userId: number;
}

export interface UpdateTaskDao {
    text?: string;
    isDone?: boolean;
}

export interface TaskResponse {
    id: number;
    text: string;
    isDone: boolean;
}

export interface TaskArrayResponse {
    data: TaskResponse[];
    meta: {
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
}
