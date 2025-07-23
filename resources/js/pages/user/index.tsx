import {Button, Col, Form, GetProps, Input, Modal, notification, Popconfirm, Row, Table, type TableProps} from 'antd'
import { User } from './user.type'
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { DataTable } from '@/components/table/data-table';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import Heading from '@/components/heading';
import { Link, router } from '@inertiajs/react';
import { useState } from 'react';

interface UserIndexProps {
    users: User[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Home',
        href: route('dashboard')
    },
    {
        title: 'User',
        href: ''
    }
]

const usersDataEndpoint = route('users.data')

export default function IndexUser({ users }: UserIndexProps){
    const [form] = Form.useForm();
    const [api, contextHolder] = notification.useNotification();

    const actions = (record: User) => {
        return (
            <div className='flex gap-2'>
                <Button color='orange' variant='outlined' icon={<EditOutlined/>} onClick={()=> handleEdit(record)}>Edit</Button>
                <Popconfirm title="Are you sure?" onConfirm={() => handleDelete(record)} okText="Yes" okType='danger'>
                    <Button color='danger' variant='outlined' icon={<DeleteOutlined/>}>Delete</Button>
                </Popconfirm>
            </div>
        )
    }

    const columns: TableProps<User>['columns'] = [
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

    const [open, setOpen] = useState(false);
    const [userSelected, setUserSelected] = useState<User | null>(null);

    const handleEdit = (user: User) => {
        setOpen(true);
        setUserSelected(user);
        form.setFieldsValue({
            name: user.name,
            email: user.email
        });
    }

    const submitEdit = (values: any) => {
        if (!userSelected) return;

        router.put(route('users.update', userSelected?.id), values, {
            onSuccess: () => {
                api.success({
                    message: 'Successfully Update User',
                    placement: 'topRight'
                });
                setOpen(false);
                setUserSelected(null);
                form.resetFields();
                
                router.reload({
                    only: ['users.data']
                })
            }
        })
    }

    const handleDelete = (user: User) => {
        router.delete(route('users.delete', user.id), {
            onSuccess: () => {
                api.success({
                    message: 'Successfully Delete User',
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
                <Heading title='Users'></Heading>
                <Link href={route('users.add')}>
                    <Button variant='solid' color='primary' icon={<PlusOutlined/>}>Add Users</Button>
                </Link>
            </div>
            <DataTable 
                endpoint={usersDataEndpoint}
                columns={columns}
                rowKey='id'
            />

            <Modal
                title="Edit User"
                centered
                open={open}
                onCancel={() => setOpen(false)}
                width={1000}
                footer={null}
            >
                <hr />
                <div className='mt-4'>
                    <Form form={form} onFinish={submitEdit} autoComplete="off" layout="vertical">
                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item
                                    label="Name"
                                    name="name"
                                    rules={[
                                        {required: true}
                                    ]}
                                >
                                    <Input placeholder="Enter name..."/>
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item
                                    label="Email"
                                    name="email"
                                    rules={[
                                        {required: true}
                                    ]}
                                >
                                    <Input placeholder="Enter email..."/>
                                </Form.Item>
                            </Col>
                        </Row>

                        <div className='flex justify-end gap4'>
                            <Button htmlType='submit' color='primary' variant='solid'>Submit</Button>
                        </div>
                    </Form>
                </div>
            </Modal>
        </AppLayout>
    )
}