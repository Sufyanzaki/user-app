
export type UserDto = {
    id: string;
    name: string;
    email: string;
    role: "admin" | "user" | "moderator";
    status: "active" | "banned" | "pending";
    creation: string;
};

export type AddUserInput = Omit<UserDto, "id">;
export type EditUserInput = Partial<AddUserInput>;