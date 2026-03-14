import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock form submission
    console.log('Form submitted:', formData);
    
    toast.success('Thank you! We\'ll contact you soon about your order.');
    
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  const handleWhatsAppOrder = () => {
    const message = `Hi! I'm interested in Cultural Roots Care products.`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2 className="contact-title">Ready to Transform Your Hair?</h2>
            <p className="contact-description">
              Get in touch with us to place your order or learn more about our organic hair growth oils.
            </p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-method-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="contact-method-title">Call or WhatsApp</h4>
                  <p className="contact-method-text">Quick response within 24 hours</p>
                  <Button 
                    onClick={handleWhatsAppOrder}
                    variant="outline"
                    className="mt-2"
                  >
                    Message on WhatsApp
                  </Button>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="contact-method-title">Email Us</h4>
                  <p className="contact-method-text">info@culturalrootscare.com</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-method-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="contact-method-title">Shipping</h4>
                  <p className="contact-method-text">We ship nationwide within 3-5 business days</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <form onSubmit={handleSubmit} className="contact-form">
              <h3 className="form-title">Send Us a Message</h3>
              
              <div className="form-group">
                <label htmlFor="name" className="form-label">Name</label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone" className="form-label">Phone (Optional)</label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us which products you're interested in..."
                  rows={4}
                  required
                />
              </div>

              <Button type="submit" className="form-submit-btn">
                <Send size={18} className="mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
