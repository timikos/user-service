import { Dispatch, SetStateAction } from "react";

export interface User {
    id?: number;
    username: string;
    age: number;
}

export interface DBWidgetProps {
    isLoading: boolean;
    setIsLoading: Dispatch<SetStateAction<boolean>>;
}