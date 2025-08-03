import { Table, Button, Tag, Row, Col, Card } from 'antd';

const highlightDiff = (value, allValues) => {
    const isDifferent = allValues.some(v => v !== value);
    return (
      <div style={{ background: isDifferent ? '#fff1f0' : '#f6ffed', padding: '4px' }}>
        {value}
      </div>
    );
  };

  const ComparisonTable = ({ products, onRemove }) => {
    const keys = Object.keys(products[0].features);
    const columns = [
        {
          title: 'Product',
          dataIndex: 'name',
          width: '14%',
          render: (text, record) => (
            <div>
              <strong>{record.name}</strong> <br />
              <span>{record.brand}</span>
            </div>
          )
        },
        {
          title: 'Image',
          dataIndex: 'image',
          width: '15%',
          render: (src) => <img src={src} alt="product" style={{ height: 60 }} />
        },
        {
          title: 'Price',
          dataIndex: 'price',
          width: '14%'
        },
        {
          title: 'Battery',
          dataIndex: ['features', 'battery'],
          width: '14%',
          render: (value) => highlightDiff(value, products.map(p => p.features.battery))
        },
        {
          title: 'Screen',
          width: '14%',
          dataIndex: ['features', 'screen'],
          render: (value) => highlightDiff(value, products.map(p => p.features.screen))
        },
        {
          title: 'Camera',
          width: '14%',
          dataIndex: ['features', 'camera'],
          render: (value) => highlightDiff(value, products.map(p => p.features.camera))
        },
        {
          title: 'Action',
          dataIndex: 'id',
          width: '14%',
          render: (id) => (
            <Button size="small" danger onClick={() => onRemove(id)}>
              Remove
            </Button>
          )
        }
      ];
      
    return (
     <Table
      dataSource={products}
      columns={columns}
      rowKey="id"
      pagination={false}
      scroll={{ x: true }}
    />
    );
  };
  
export default ComparisonTable;
