import Heading from "@/components/heading";
import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";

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
        title: 'Edit',
        href: ''
    },
]

export default function UserEdit(){
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Heading title="Edit User"/>
        </AppLayout>
    )
}