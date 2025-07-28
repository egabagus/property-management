import Heading from "@/components/heading";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { router } from "@inertiajs/react";
import { Button, Col, Form, Input, notification, Row } from "antd";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Home',
        href: route('dashboard')
    },
    {
        title: 'Users',
        href: route('users.index')
    },
    {
        title: 'Add',
        href: ''
    },
]

export default function UserAdd() {
    const [form] = Form.useForm();
    const [api, contextHolder] = notification.useNotification();

    const handleSubmit = (values: any) => {
        router.post(route('users.create'), values, {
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
            <Heading title="Create Users"/>

            <div className="p-6 rounded-xl shadow-xl">
                <Form form={form} onFinish={handleSubmit} autoComplete="off" layout="vertical">
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Name"
                                name="name"
                                rules={[
                                    {required: true},
                                    {min: 4}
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
                                    {required: true},
                                    {type: "email"}
                                ]}
                            >
                                <Input placeholder="Enter email..."/>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Password"
                                name="password"
                                rules={[
                                    {required: true}
                                ]}
                            >
                                <Input.Password placeholder="Enter password..."/>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Button className="mt-8" variant="solid" color="primary" htmlType="submit">Submit</Button>
                </Form>
            </div>
        </AppLayout>
    )
}