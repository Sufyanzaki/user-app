import {useMutation} from "@apollo/client";
import {ADD_USER_MUTATION, EDIT_USER_MUTATION} from "../../queries/user/mutation.ts";
import {useEffect} from "react";
import {useUserDetails} from "./useUserDetails.ts";
import {useStore} from "../../store/store.ts";
import {useSearchParams} from "react-router-dom";
import {Form, message} from "antd";

export interface UserFormValues {
    name: string;
    email: string;
    role: "admin" | "user" | "moderator";
    status: "active" | "banned" | "pending";
}

export function useUserForm() {
    const [form] = Form.useForm<UserFormValues>();

    const addUserState = useStore((state) => state.addUser);
    const editUserState = useStore((state) => state.editUser);

    const [searchParams] = useSearchParams();
    const userId = searchParams.get("userId") ?? undefined;

    const {user, loading: loadingUser} = useUserDetails(userId);

    const [createUser, { loading: creating }] = useMutation(ADD_USER_MUTATION);
    const [updateUser, { loading: updating }] = useMutation(EDIT_USER_MUTATION);

    useEffect(() => {
        if (!user) {
            form.setFieldsValue({
                name: "",
                email: "",
                role: "admin",
                status: "active",
            });
            return
        }

        form.setFieldsValue({
            name: user.name,
            email: user.email,
            role: user.role,
            status: user.status,
        });
    }, [user, form]);

    const onSubmit = async (values: UserFormValues, onSuccess: () => void) => {
        if (userId) {
            await updateUser({
                variables: { id: userId, ...values },
                // update: (cache, { data }) => {
                //     if (!data?.editUser) return;
                //
                //     cache.writeFragment({
                //         id: `User:${data.editUser.id}`,
                //         fragment: gql`
                //             fragment EditedUser on User {
                //               id
                //               name
                //               email
                //               role
                //               status
                //             }
                //           `,
                //         data: data.editUser,
                //     });
                // },
                onCompleted: ({updateUser}) => {
                    editUserState(updateUser);
                    message.success("User updated successfully!");
                    onSuccess();
                },
                onError: (err) => console.error("Error updating user:", err),
            });
        } else {
            await createUser({
                variables: { ...values, creation: new Date().toISOString() },
                // update: (cache, { data }) => {
                //     if (!data?.createUser) return;
                //
                //     cache.modify({
                //         fields: {
                //             allUsers(existingUsers = []) {
                //                 const newUserRef = cache.writeFragment({
                //                     data: data.createUser,
                //                     fragment: gql`
                //                       fragment NewUser on User {
                //                         id
                //                         name
                //                         email
                //                         role
                //                         status
                //                         creation
                //                       }
                //                     `,
                //                 });
                //
                //                 return [...existingUsers, newUserRef];
                //             },
                //         },
                //     });
                // },
                onCompleted: ({createUser}) => {
                    addUserState(createUser);
                    form.resetFields();
                    message.success("User created successfully!");
                    onSuccess();
                },
                onError: (err) => console.error("Error adding user:", err),
            });
        }
    };

    return {
        form,
        onSubmit,
        loading: creating || updating,
        loadingUser,
        isEditMode: !!userId,
    };
}
