import { Button, Space } from 'antd';

const CompareBar = ({ selected, onClear, onCompare }) => (
    <Space style={{ margin: '20px 0' }}>
        <span style={{ color: "#1677ff" }}>{selected.length} selected</span>
        <Button type="primary" onClick={onCompare} disabled={selected.length < 2}>
            Compare
        </Button>
        <Button danger onClick={onClear}>Clear</Button>
    </Space>
);
export default CompareBar;
