import Heading from "@/components/heading";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { router } from "@inertiajs/react";
import { Button, Col, Form, Input, notification, Row } from "antd";
import { Permission } from "./role.type";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Home',
        href: route('dashboard')
    },
    {
        title: 'Roles',
        href: route('roles.index')
    },
    {
        title: 'Add',
        href: ''
    },
]

interface PermissionIndexProps {
    permissions: Permission[];
}

export default function RoleAdd({permissions}: PermissionIndexProps) {
    const [form] = Form.useForm();
    const [api, contextHolder] = notification.useNotification();

    const groupedPermissions = permissions.reduce<Record<string, Permission[]>>((groups, permission) => {
        const model = permission.model;

        if (typeof model === "undefined") {
            return groups;
        }

        if (!groups[model]) {
            groups[model] = [];
        }

        groups[model].push(permission);
        return groups;
    }, {})

    const handleSubmit = (values: any) => {
        router.post(route('roles.create'), values, {
            onSuccess: () => {
                api.success({
                    message: "Success",
                    description: "User created successfully!",
                    placement: "topRight"
                });
                router.visit(route('users.index'))
            },
            onError: (errors) => {
                api.error({
                    message: "Error",
                    description: errors.error,
                    placement: "topRight"
                })

                form.setFields(
                    Object.keys(errors).map(key => ({
                        name: key,
                        errors: Array.isArray(errors[key]) ? errors[key] : [errors[key]]
                    }))
                );
            }
        })
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            {contextHolder}
            <Heading title="Create Roles"/>

            <div className="p-6 rounded-xl shadow-xl">
                <Form form={form} onFinish={handleSubmit} autoComplete="off" layout="vertical">
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Name"
                                name="name"
                                rules={[
                                    {required: true}
                                ]}
                            >
                                <Input placeholder="Enter role name..."/>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Guard Name"
                                name="guard_name"
                                rules={[
                                    {required: true}
                                ]}
                            >
                                <Input placeholder="Enter guard name..."/>
                            </Form.Item>
                        </Col>
                    </Row>

                    <div>
                        {permissions.map}
                    </div>

                    <Button className="mt-8" variant="solid" color="primary" htmlType="submit">Submit</Button>
                </Form>
            </div>
        </AppLayout>
    )
}