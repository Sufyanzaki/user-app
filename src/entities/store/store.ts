import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createUserStore, type UserStore } from "./user-store";

type RootStore = UserStore;

export const useStore = create<RootStore>()(
    devtools((...args) => ({
        ...createUserStore(...args),
    }))
);
