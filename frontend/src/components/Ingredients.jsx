import React from 'react';
import { ingredients } from '../data/mock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Leaf } from 'lucide-react';

const Ingredients = () => {
  return (
    <section id="ingredients" className="ingredients-section">
      <div className="section-container">
        <div className="section-header">
          <div className="ingredients-badge">
            <Leaf size={20} />
            <span>100% Organic Ingredients</span>
          </div>
          <h2 className="section-title">Pure. Natural. Effective.</h2>
          <p className="section-subtitle">
            We use only the finest organic ingredients, sourced ethically and crafted with care
          </p>
        </div>

        <div className="ingredients-grid">
          {ingredients.map((ingredient) => (
            <Card key={ingredient.id} className="ingredient-card">
              <div className="ingredient-image-wrapper">
                <img 
                  src={ingredient.image} 
                  alt={ingredient.name}
                  className="ingredient-image"
                />
              </div>
              <CardHeader>
                <CardTitle className="ingredient-title">{ingredient.name}</CardTitle>
                <CardDescription className="ingredient-benefit">
                  {ingredient.benefit}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ingredients;
