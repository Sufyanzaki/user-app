import React from "react";
import { Modal } from "antd";

export type BaseModalProps = {
    open: boolean;
    onClose: () => void;
    title?: string;
    children?: React.ReactNode;
    width?: number | string | { [key: string]: string };
    footer?: React.ReactNode;
};

const BaseModal: React.FC<BaseModalProps> = ({
                                                 open,
                                                 onClose,
                                                 title = "",
                                                 children,
                                                 width = { xs: "90%", sm: "80%", md: "50%", lg: "30%" },
                                                 footer = null,
                                             }) => {
    return (
        <Modal
            centered
            open={open}
            title={title}
            onCancel={onClose}
            footer={footer}
            width={width}
        >
            {children}
        </Modal>
    );
};

export default BaseModal;
