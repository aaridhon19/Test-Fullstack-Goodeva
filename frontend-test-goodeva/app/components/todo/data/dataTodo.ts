export interface Todo {
    id: string;
    title: string;
    status: string;
    problem_desc?: string;
    ai_recommendation?: string;
    created_at: number;
    updated_at?: number;
}