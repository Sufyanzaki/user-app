"use client";

import {Button, Form, Input, Select} from "antd";
import {useUserForm} from "../../../entities/user/hooks/useUserForm.ts";

const roleOptions = [
    { label: "Admin", value: "admin" },
    { label: "User", value: "user" },
    { label: "Moderator", value: "moderator" },
];

const statusOptions = [
    { label: "Active", value: "active" },
    { label: "Banned", value: "banned" },
    { label: "Pending", value: "pending" },
];

export default function UserForm({ onSuccess }: { onSuccess: () => void }) {
    const {
        form,
        onSubmit,
        loading,
        isEditMode,
    } = useUserForm();

    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={(values) => onSubmit(values, onSuccess)}
        >
            <Form.Item
                label="Name"
                name="name"
                rules={[{ required: true, message: "Name is required" }]}
            >
                <Input placeholder="Enter name" />
            </Form.Item>

            <Form.Item
                label="Email"
                name="email"
                rules={[
                    { required: true, message: "Email is required" },
                    { type: "email", message: "Invalid email address" },
                ]}
            >
                <Input placeholder="Enter email" />
            </Form.Item>

            <Form.Item
                label="Role"
                name="role"
                rules={[{ required: true, message: "Please select a role" }]}
            >
                <Select placeholder="Select role" options={roleOptions} />
            </Form.Item>

            <Form.Item
                label="Status"
                name="status"
                rules={[{ required: true, message: "Please select a status" }]}
            >
                <Select placeholder="Select status" options={statusOptions} />
            </Form.Item>

            <Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block>
                    {isEditMode ? "Update User" : "Add User"}
                </Button>
            </Form.Item>
        </Form>
    );
}
