import type { StateCreator } from "zustand";
import type { UserDto } from "../types/user";

export interface UserStore {
    users: UserDto[];
    setUsers: (users: UserDto[]) => void;
    addUser: (user: UserDto) => void;
    removeUser: (id: string) => void;
    editUser: (updatedUser: UserDto) => void;
}

export const createUserStore: StateCreator<UserStore, [], [], UserStore> = (set) => ({
    users: [],
    setUsers: (users) => set({ users }),
    addUser: (user) => set((state) => ({ users: [...state.users, user] })),
    removeUser: (id) => set((state) => ({ users: state.users.filter((u) => u.id !== id) })),
    editUser: (updatedUser) => {
        return set((state) => ({
            users: state.users.map((u) => (u.id === updatedUser.id ? { ...u, ...updatedUser } : u)),
        }))
    }
});
