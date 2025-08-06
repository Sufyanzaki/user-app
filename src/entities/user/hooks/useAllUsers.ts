import { useQuery } from "@apollo/client";
import { GET_USERS } from "../../queries/user/query.ts";
import {useEffect, useMemo} from "react";
import {useStore} from "../../store/store.ts";

export function useAllUsers() {
    const { data, loading, error } = useQuery(GET_USERS);
    const setUsers = useStore((state) => state.setUsers);

    //the effect and users binding are optional, you can simply return all users as users:data?.allUsers ?? []

    useEffect(() => {
        if (data?.allUsers) setUsers(data.allUsers)
    }, [data, setUsers]);

    const users = useStore((state) => state.users);

    return {
        users: useMemo(() => JSON.parse(JSON.stringify(users || [])), [users]), //deep copy to make it mutable
        loading,
        error,
    };
}
