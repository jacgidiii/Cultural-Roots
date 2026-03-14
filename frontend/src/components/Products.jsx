import React from 'react';
import { products } from '../data/mock';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Check } from 'lucide-react';

const Products = () => {
  const handleOrderClick = (productName) => {
    const message = `Hi! I'm interested in ordering ${productName}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="products" className="products-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Our Hair Growth Oils</h2>
          <p className="section-subtitle">
            Handcrafted with love for your natural crown
          </p>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <Card key={product.id} className="product-card">
              <div className="product-image-wrapper">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-image"
                />
              </div>
              <CardHeader>
                <CardTitle className="product-title">{product.name}</CardTitle>
                <CardDescription className="product-description">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="product-benefits">
                  {product.benefits.map((benefit, index) => (
                    <div key={index} className="benefit-item">
                      <Check size={16} className="benefit-icon" />
                      <span className="benefit-text">{benefit}</span>
                    </div>
                  ))}
                </div>
                <div className="product-price">
                  ${product.price}
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  onClick={() => handleOrderClick(product.name)}
                  className="product-order-btn"
                >
                  Order Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
