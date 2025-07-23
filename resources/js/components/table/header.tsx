import { Button } from "antd";
import Search from "antd/es/input/Search";
import { DownOutlined, FilterOutlined } from "@ant-design/icons"

interface HeaderTableProps {
    onSearch: (value: string) => void;
    className?: string;
    loading?: boolean;
}

export default function HeaderTable({
    onSearch,
    className = "",
    loading = false
}: HeaderTableProps) {
    const handleSearch = (value: string) => {
        onSearch(value);
    }

    return (
        <div className="flex justify-between mb-4">
            <div>
                <Button icon={<DownOutlined/>} variant="filled" color="default" iconPosition="end">Actions</Button>
            </div>
            <div className="flex justify-end gap-4">
                <div className="w-md">
                    <Search
                        placeholder="What are you looking for?"
                        onSearch={handleSearch}
                        className={className}
                        loading={loading}
                    />
                </div>
                <div>
                    <Button icon={<FilterOutlined/>}>Filter</Button>
                </div>
            </div>
        </div>
    )
}