import '../../../shared/config/ag-grid.config.ts';
import {useCallback, useMemo, useState} from "react";
import {AgGridReact} from "ag-grid-react";
import {type ColDef} from "ag-grid-community";
import {DeleteOutlined, EditOutlined, MoonOutlined, PlusOutlined, SunOutlined} from '@ant-design/icons';
import {Button, Modal, Tag} from 'antd';
import {useAllUsers} from "../../../entities/user/hooks/useAllUsers.ts";
import FormModal from "../modals/FormModal.tsx";
import {useDeleteUser} from "../../../entities/user/hooks/useUserDelete.ts";
import {useSearchParams} from "react-router-dom";
import {useUpdateStatus} from "../../../entities/user/hooks/useUpdateStatus.ts";
import { useTheme } from '../../../app/providers/theme.tsx';

import 'ag-grid-community/styles/ag-theme-quartz.css';

function renderStatusTag(status: string) {
    let color: "green" | "red" | "gold" = "green";

    switch (status) {
        case "banned":
            color = "red";
            break;
        case "pending":
            color = "gold";
            break;
        case "active":
        default:
            color = "green";
    }

    return <Tag color={color} className="capitalize">{status}</Tag>;
}

export default function UserTable() {

    const { darkMode, toggleTheme } = useTheme();

    const gridThemeClass = darkMode ? 'ag-theme-quartz-dark' : 'ag-theme-quartz';

    const [_, setSearchParams] = useSearchParams();

    const defaultColDef = useMemo(()=>{
        return {
            flex: 1,
            filter: true,
            sortable: true,
            floatingFilter: true,
            resizable: false,
            enableRowGroup: true,
            filterParams: {
                debounceMs: 1,
                buttons: ['apply','clear','cancel','reset'],
            }
        }
    }, [])

    const [open, setOpen] = useState(false);

    const { users, loading } = useAllUsers();
    const { deleteUser, deleteLoading } = useDeleteUser();
    const {updateStatus} = useUpdateStatus();

    const handleEdit = useCallback((userId: string) => {
        setSearchParams({ userId });
        setOpen(true);
    }, []);

    const handleDelete = useCallback((userId: string) => {

        Modal.confirm({
            title: 'Confirm Delete',
            content: 'Are you sure you want to delete this user?',
            okText: 'Delete',
            okType: 'danger',
            cancelText: 'Cancel',
            onOk: () => deleteUser({ variables: { id: userId } })
        });
    }, [deleteUser]);

    function renderActionButton(userId: string){
        return (
            <div className="flex gap-2 items-center">
                <button
                    className="text-blue-500 hover:text-blue-700"
                    onClick={() => handleEdit(userId)}
                    title="Edit"
                >
                    <EditOutlined />
                </button>
                <button
                    className="text-red-500 hover:text-red-700"
                    onClick={() => handleDelete(userId)}
                    title="Delete"
                    disabled={deleteLoading}
                >
                    <DeleteOutlined />
                </button>
            </div>
        );
    }

    const colDefs = useMemo<ColDef[]>(
        () => [
            {
                field: "name",
                headerName: "Name",
                filter: "agTextColumnFilter",
            },
            {
                field: "email",
                headerName: "Email",
                filter: "agTextColumnFilter",
            },
            {
                field: "role",
                headerName: "Role",
                cellEditor: 'agSelectCellEditor',
                cellEditorParams: {
                    values: ["admin", "user", "moderator"],
                },
                editable: true,
                singleClickEdit: true,
            },
            {
                field: "status",
                headerName: "Status",
                cellRenderer: (params: { value: string }) => renderStatusTag(params.value),
            },
            {
                field: "creation",
                headerName: "Created At",
                filter: "agDateColumnFilter",
                filterParams: {
                    browserDatePicker: true,
                    minValidYear: 1900,
                    suppressAndOrCondition: true,
                    comparator: (filterLocalDateAtMidnight: Date, cellValue: string) => {
                        const cellDate = new Date(cellValue);
                        if (cellDate < filterLocalDateAtMidnight) return -1;
                        if (cellDate > filterLocalDateAtMidnight) return 1;
                        return 0;
                    }
                },
                valueFormatter: ({ value }) => {
                    const date = new Date(value);
                    return `${date.getDate().toString().padStart(2, "0")}/${
                        (date.getMonth() + 1).toString().padStart(2, "0")
                    }/${date.getFullYear()}`;
                },
                tooltipValueGetter: ({ value }) => new Date(value).toISOString(),
                tooltipField: "creation",
                cellRendererParams: {
                    tooltipComponent: "agTooltipComponent"
                }
            },
            {
                headerName: "Actions",
                field: "id",
                filter: false,
                menuTabs: [],
                cellRenderer: (params: { value: string }) => renderActionButton(params.value),
            },
        ],
        [handleEdit, handleDelete]
    );

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">All Users</h2>
                <div className="flex items-center gap-2">
                    <Button
                        icon={darkMode ? <SunOutlined /> : <MoonOutlined />}
                        onClick={toggleTheme}
                        shape="circle"
                        title="Toggle Theme"
                    />
                    <Button onClick={() => setOpen(true)}>
                        <PlusOutlined className="mr-2 h-4 w-4" />
                        Add User
                    </Button>
                </div>
            </div>

            <div className={`${gridThemeClass}`}>
                <AgGridReact
                    defaultColDef={defaultColDef}
                    rowData={users}
                    suppressCellFocus
                    rowGroupPanelShow="never"
                    columnDefs={colDefs}
                    pagination={true}
                    paginationPageSize={10}
                    paginationPageSizeSelector={[10, 20]}
                    domLayout="autoHeight"
                    suppressScrollOnNewData
                    stopEditingWhenCellsLoseFocus={true}
                    onCellValueChanged={({ data, colDef, newValue, oldValue }) => {
                        if (colDef.field === "role" && newValue !== oldValue) {
                            updateStatus({variables: { id: data.id, role: newValue }});
                        }
                    }}
                    overlayLoadingTemplate={
                        loading
                            ? '<span class="ag-overlay-loading-center">Loading...</span>'
                            : undefined
                    }
                />
            </div>

            <FormModal open={open} setOpen={setOpen}/>
        </div>
    );
}
