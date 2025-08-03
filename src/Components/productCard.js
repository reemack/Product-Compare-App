import { Card, Checkbox } from 'antd';

const ProductCard = ({ product, onCompareToggle, isChecked }) => {
    return (
        <Card
            hoverable
            style={{ width: 240, padding: "10px" }}
            cover={<img
                alt={product.name}
                src={product.image}
                style={{ height: "160px" }}
            />}
        >
            <Card.Meta title={product.name} description={product.brand} />
            <p><strong>Price:</strong> {product.price}</p>
            <ul>
                <li><strong>Battery:</strong> {product.features.battery}</li>
                <li><strong>Screen:</strong> {product.features.screen}</li>
                <li><strong>Camera:</strong> {product.features.camera}</li>
            </ul>
            <Checkbox checked={isChecked} onChange={() => onCompareToggle(product)}>
                Add to Compare
            </Checkbox>
        </Card>

    )

}
export default ProductCard;