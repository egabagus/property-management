import { DownOutlined, FilterOutlined } from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { Button, Input, Table } from "antd";
import axios from "axios";
import { useEffect, useState } from "react";

export interface DataTableProps {
    endpoint: string;
    columns: any[];
    rowKey: string;
}

export function DataTable({
    endpoint,
    columns,
    rowKey = 'id'
}: DataTableProps) {
    const [pagination, setPagination] = useState({ current: 1, pageSize: 10 });
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [sorter, setSorter] = useState<{ field?: string; order?: string }>({});

    useEffect(() => {
        const timeout = setTimeout(() => setDebouncedSearch(search), 500);
        return () => clearTimeout(timeout);
    }, [search]);

    const { data, isLoading } = useQuery({
        queryKey: [
            endpoint, {
                page: pagination.current,
                per_page: pagination.pageSize,
                search: debouncedSearch,
                sort_by: sorter.field,
                sort_order: sorter.order
            }
        ],
        queryFn: async ({ queryKey }) => {
            const [_key, params] = queryKey;
            const response = await axios.get(endpoint, { params });
            return response.data;
        }
    });

    const handleTableChange = (paginationData: { current: any; pageSize: any; }, _filters: any, sorterData: { order: string; field: any; }) => {
        setPagination({
            current: paginationData.current,
            pageSize: paginationData.pageSize,
        });

        if (sorterData.order) {
            setSorter({
                field: sorterData.field,
                order: sorterData.order === 'ascend' ? 'asc' : 'desc',
            });
        } else {
            setSorter({});
        }
    };

    const footer = () => {
        if (!data) return null;
        
        const { from, to, total } = data;
        return (
            <div className="text-xs text-gray-500">Showing <b>{from}-{to}</b> data from <b>{total}</b> records</div>
        );
    }

    return (
        <div className="p-6 rounded-xl shadow-xl">
            <div className="flex justify-between mb-4">
                <div>
                    <Button icon={<DownOutlined/>} variant="filled" color="default" iconPosition="end">Actions</Button>
                </div>
                <div className="flex justify-end gap-4">
                    <div className="w-full">
                        <Input.Search
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            allowClear
                        />
                    </div>
                    <div>
                        <Button icon={<FilterOutlined/>}>Filter</Button>
                    </div>
                </div>
            </div>

            <Table
                columns={columns}
                dataSource={data?.data || []}
                loading={isLoading}
                rowKey={rowKey}
                pagination={{
                    current: pagination.current,
                    pageSize: pagination.pageSize,
                    total: data?.total,
                }}
                onChange={handleTableChange}
                footer={footer}
            />
        </div>
    );

}