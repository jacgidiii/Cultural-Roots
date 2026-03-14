import React from 'react';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Nourish Your Crown,
              <span className="hero-title-accent"> Naturally</span>
            </h1>
            <p className="hero-description">
              Organic, handmade hair growth oils crafted specifically for locs, kinky, curly, and coily hair. 
              Embrace your natural beauty with ingredients from the earth.
            </p>
            <div className="hero-cta">
              <Button 
                onClick={scrollToProducts}
                className="hero-btn-primary"
              >
                Shop Now <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button 
                variant="outline" 
                onClick={() => document.getElementById('ingredients')?.scrollIntoView({ behavior: 'smooth' })}
                className="hero-btn-secondary"
              >
                Our Ingredients
              </Button>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1731055018837-08f15da1c712?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzZ8MHwxfHNlYXJjaHwxfHxsb2NzJTIwZHJlYWRsb2Nrc3xlbnwwfHx8fDE3NzM0NTU2OTZ8MA&ixlib=rb-4.1.0&q=85" 
              alt="Beautiful natural hair"
              className="hero-main-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
