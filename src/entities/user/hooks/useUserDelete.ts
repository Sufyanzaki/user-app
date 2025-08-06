import {useMutation} from "@apollo/client";
import {message} from "antd";
import {DELETE_USER_MUTATION} from "../../queries/user/mutation.ts";
import {useStore} from "../../store/store.ts";

export function useDeleteUser() {

    const removeUserFromStore = useStore((state) => state.removeUser);

    const [deleteUser, { loading: deleteLoading, error: deleteError }] = useMutation(DELETE_USER_MUTATION, {
        // update(cache, { data }) {
        //     if (!data?.deleteUser) return;
        //     cache.modify({
        //         fields: {
        //             allUsers(existingUserRefs: ReadonlyArray<Reference> = [], { readField }) {
        //                 return existingUserRefs.filter(
        //                     (userRef) => readField("id", userRef) !== data.deleteUser.id
        //                 );
        //             },
        //         },
        //     });
        // },
        onCompleted: ({deleteUser}) => {
            removeUserFromStore(deleteUser.id)
            return message.success("User deleted successfully")
        },
        onError: (error) =>message.error(`Failed to delete user: ${error.message}`),

    });

    return {
        deleteUser,
        deleteLoading,
        deleteError,
    };
}
