export interface Task {
    id: number;
    text: string;
    isDone: boolean;
    userId: number;
}

export interface CreateTaskDto {
    text: string;
}

export interface CreateTaskDao {
    text: string;
    isDone: boolean;
    userId: number;
}

export interface UpdateTaskDto {
    text?: string;
    isDone?: boolean;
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
