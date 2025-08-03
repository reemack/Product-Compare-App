import { useState, useEffect } from 'react';
import './App.css';
import 'antd/dist/reset.css';
import ProductCard from './Components/productCard';
import CompareBar from './Components/compareBar';
import ComparisonTable from './Components/comparisonTable';
import { products } from './Components/products';
import { Row, Col, Input, Switch, Layout, Menu } from 'antd';
const { Search } = Input;
const { Header } = Layout;

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [compareList, setCompareList] = useState(() => {
    const saved = localStorage.getItem("compareList");
    return saved ? JSON.parse(saved) : [];
  });

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    localStorage.setItem("compareList", JSON.stringify(compareList));
  }, [compareList]);

  const clearCompare = () => {
    setCompareList([]);
    setShowComparison(false);
  };

  const removeItem = (id) => {
    setCompareList(prev => prev.filter(p => p.id !== id));
  };

  const toggleCompare = (product) => {
    setCompareList(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : prev.length < 3 ? [...prev, product] : prev
    );
  };

  const itemsPerPage = 4; // Number of products per page
  const [currentPage, setCurrentPage] = useState(0);

  const startIndex = currentPage * itemsPerPage;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleNext = () => {
    if ((currentPage + 1) * itemsPerPage < products.length) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  return (
    <Layout className={darkMode ? 'dark-theme' : 'light-theme'}>
      <Header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: darkMode ? '#1f1f1f' : '#fff',
        padding: '0 24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: darkMode ? '#fff' : '#000' }}>
          🛍️ Product Compare
        </div>

        <Menu
          theme={darkMode ? 'dark' : 'light'}
          mode="horizontal"
          defaultSelectedKeys={['1']}
          style={{ flex: 1, justifyContent: 'center', background: 'transparent' }}
          items={[
            { key: '1', label: 'Home' },
            { key: '2', label: 'Products' },
            { key: '3', label: 'Compare' }
          ]}
        />

        <Switch
          checked={darkMode}
          onChange={setDarkMode}
          checkedChildren="🌙"
          unCheckedChildren="☀️"
        />
      </Header>

      <Row className='main-container'>
        <Search
          placeholder="Search by name or brand"
          onChange={e => setSearchTerm(e.target.value)}
          style={{ marginBottom: 20 }}
        />
        <Row gutter={[16]} style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'space-between' }}>
          <Col xs={24} sm={12} md={4} lg={4} >
            {!searchTerm &&
              <Menu
                style={{ background: 'none' }}
                theme={darkMode ? 'dark' : 'light'}
                defaultSelectedKeys={['all']}
                items={[
                  { key: 'all', icon: '📱', label: 'All Products' },
                  { key: 'brands', icon: '🏷️', label: 'Brands' },
                  { key: 'capacity', icon: '⚡', label: 'Capacity Range' },
                  { key: 'fastCharging', icon: '🔌', label: 'Fast Charging' },
                  { key: 'price', icon: '💰', label: 'Price Range' },
                  { key: 'compare', icon: '📊', label: 'Compare Batteries' },
                  { key: 'saved', icon: '📁', label: 'Saved Comparisons' },
                  { key: 'support', icon: '📞', label: 'Support' }
                ]}
              />
            }
          </Col>
          <Col xs={24} sm={12} md={20} lg={20} >
            <div style={{ padding: 20 }}>
              {!searchTerm && <h2>📱 Product Showcase</h2>}
            </div>
            <Row gutter={[16]} style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                {currentProducts.map(product => (
                  <ProductCard
                    product={product}
                    onCompareToggle={toggleCompare}
                    isChecked={!!compareList.find(p => p.id === product.id)}
                  />
                ))}
              </div>
              {!searchTerm &&
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: '20px',
                    gap: '10px',
                  }}

                >
                  <button onClick={handlePrev} disabled={currentPage === 0} >
                    &lt;
                  </button>
                  <span style={{ margin: '0 10px' }}>Page {currentPage + 1}</span>
                  <button
                    onClick={handleNext}
                    disabled={(currentPage + 1) * itemsPerPage >= products.length}
                  >
                    &gt;
                  </button>
                </div>
              }
            </Row>
            {!searchTerm &&
              <>
                <Row
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 40,
                  }}
                >
                  <Col>
                    <h2 style={{ margin: 0 }}>🔍 Compare Products</h2>
                  </Col>

                  <Col>
                    {compareList.length >= 2 && (
                      <CompareBar
                        selected={compareList}
                        onClear={clearCompare}
                        onCompare={() => setShowComparison(true)}
                      />
                    )}
                  </Col>
                </Row>

                <Row style={{ width: '100%' }}>
                  <Col span={24}>
                    {showComparison && (
                      <ComparisonTable
                        products={compareList}
                        onRemove={removeItem}
                      />
                    )}
                  </Col>
                </Row>
              </>
            }
          </Col>
        </Row>
      </Row>
    </Layout>
  );
}

export default App;
