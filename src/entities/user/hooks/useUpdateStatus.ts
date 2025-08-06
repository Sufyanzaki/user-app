import {useMutation} from "@apollo/client";
import {message} from "antd";
import {EDIT_USER_MUTATION} from "../../queries/user/mutation.ts"; // Make sure this mutation exists
import {useStore} from "../../store/store.ts";

export function useUpdateStatus() {
    const updateUserInStore = useStore((state) => state.editUser);

    const [updateStatus, { loading: updateLoading, error: updateError }] = useMutation(
        EDIT_USER_MUTATION,
        {
            onCompleted: ({ updateUser }) => {
                updateUserInStore(updateUser); // Assume `updateUser` contains full user data
                message.success("User status updated successfully");
            },
            onError: (error) => message.error(`Failed to update status: ${error.message}`)
        }
    );

    return {
        updateStatus,
        updateLoading,
        updateError,
    };
}
