import {Button, Col, Form, GetProps, Input, Modal, notification, Popconfirm, Row, Table, type TableProps} from 'antd'
import { Role } from './role.type'
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { DataTable } from '@/components/table/data-table';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import Heading from '@/components/heading';
import { Link, router } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Home',
        href: route('dashboard')
    },
    {
        title: 'Role',
        href: ''
    }
]

const rolesDataEndpoint = route('roles.data')

export default function IndexRole(){
    const [api, contextHolder] = notification.useNotification();

    const actions = (record: Role) => {
        return (
            <div className='flex gap-2'>
                <Button color='orange' variant='outlined' icon={<EditOutlined/>}>Edit</Button>
                <Popconfirm title="Are you sure?" onConfirm={() => handleDelete(record)} okText="Yes" okType='danger'>
                    <Button color='danger' variant='outlined' icon={<DeleteOutlined/>}>Delete</Button>
                </Popconfirm>
            </div>
        )
    }

    const columns: TableProps<Role>['columns'] = [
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
            title: "Actions",
            dataIndex: '',
            key: 'id',
            render: actions
        }
    ]

    const handleDelete = (user: Role) => {
        router.delete(route('users.delete', user.id), {
            onSuccess: () => {
                api.success({
                    message: 'Successfully Delete Role',
                    placement: 'topRight'
                })

                router.reload({
                    only: ['users.data']
                })
            }
        }) 
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            {contextHolder}
            <div className='flex justify-between'>
                <Heading title='Roles'></Heading>
                <Link href={route('roles.add')}>
                    <Button variant='solid' color='primary' icon={<PlusOutlined/>}>Add Roles</Button>
                </Link>
            </div>
            <DataTable 
                endpoint={rolesDataEndpoint}
                columns={columns}
                rowKey='id'
            />
        </AppLayout>
    )
}