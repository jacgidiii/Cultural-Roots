import React from 'react';
import { benefits } from '../data/mock';
import { Sparkles, Shield, Droplets, Heart } from 'lucide-react';

const iconMap = {
  0: Sparkles,
  1: Shield,
  2: Droplets,
  3: Heart
};

const Benefits = () => {
  return (
    <section id="benefits" className="benefits-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Why Choose Cultural Roots Care?</h2>
          <p className="section-subtitle">
            Nature's power, scientifically proven benefits
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => {
            const Icon = iconMap[index];
            return (
              <div key={benefit.id} className="benefit-card">
                <div className="benefit-icon-wrapper">
                  <Icon size={32} className="benefit-icon-svg" />
                </div>
                <h3 className="benefit-title">{benefit.title}</h3>
                <p className="benefit-description">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
