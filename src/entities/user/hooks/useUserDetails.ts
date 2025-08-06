import { useQuery } from "@apollo/client";
import {GET_USER} from "../../queries/user/query.ts";

export function useUserDetails(userId?: string) {
    const { data, loading, error } = useQuery(GET_USER, {
        variables: { id: userId },
        skip: !userId,
    });

    return {
        user: data?.User ?? null,
        loading,
        error,
    };
}