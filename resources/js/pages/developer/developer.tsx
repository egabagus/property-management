import Heading from "@/components/heading";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Button, Popconfirm, TableProps, Tag } from "antd";
import { Developer } from "./developer.type";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { DataTable } from "@/components/table/data-table";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Home',
        href: route('dashboard')
    },
    {
        title: 'Developer',
        href: route('developers.index')
    },
]

export default function DeveloperIndex() {
    const dataEndpoint = route('developers.data');

    const actions = (record: Developer) => {
        return (
            <div className='flex gap-2'>
                <Button color='orange' variant='outlined' icon={<EditOutlined />}>Edit</Button>
                <Popconfirm title="Are you sure?" onConfirm={() => console.log(record)} okText="Yes" okType='danger'>
                    <Button color='danger' variant='outlined' icon={<DeleteOutlined />}>Delete</Button>
                </Popconfirm>
            </div>
        )
    }

    const columns: TableProps<Developer>['columns'] = [
        {
            title: "Name",
            dataIndex: "name",
            key: "name"
        },
        {
            title: "Email",
            dataIndex: "email",
            key: "email"
        },
        {
            title: "Phone",
            dataIndex: "phone",
            key: "phone"
        },
        {
            title: "Website",
            dataIndex: "website",
            key: "website"
        },
        {
            title: "Status",
            dataIndex: "status_label",
            key: "status_label",
            render: (record) => {
                return (
                    <Tag>{record}</Tag>
                )
            }
        },
        {
            title: "Actions",
            dataIndex: '',
            key: 'id',
            render: actions
        }
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Heading title="Developers" />
            <DataTable
                endpoint={dataEndpoint}
                columns={columns}
                rowKey='id'
            />
        </AppLayout>
    )
}