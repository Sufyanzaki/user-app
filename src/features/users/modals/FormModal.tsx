import React from "react";
import { useSearchParams } from "react-router-dom";
import UserForm from "../forms/UserForm.tsx";
import BaseModal from "../../../shared/ui/base-modal.tsx";

type ModalProps = {
    open: boolean;
    setOpen: (open: boolean) => void;
};

const FormModal: React.FC<ModalProps> = ({ open, setOpen }) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const handleClose = () => {
        if (searchParams.has("userId")) {
            searchParams.delete("userId");
            setSearchParams(searchParams);
        }
        setOpen(false);
    };

    return (
        <BaseModal open={open} onClose={handleClose} title="User Form">
            <UserForm onSuccess={handleClose} />
        </BaseModal>
    );
};

export default FormModal;
