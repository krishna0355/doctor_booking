import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Plus, Minus, Trash2, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, clearCart, getCartTotal } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [orderData, setOrderData] = useState({
    customer_name: '',
    phone: '',
    email: '',
    shipping_address: ''
  });

  const formatPrice = (priceInPaise) => {
    return `₹${(priceInPaise / 100).toFixed(0)}`;
  };

  const handleQuantityChange = (medicineId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(medicineId);
      toast.info('Item removed from cart');
    } else {
      updateQuantity(medicineId, newQuantity);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setIsCheckingOut(true);

    try {
      // Prepare order items
      const orderItems = items.map(item => ({
        medicine_id: item.id,
        quantity: item.quantity
      }));

      const orderPayload = {
        ...orderData,
        items: orderItems
      };

      const response = await axios.post(`${API}/orders`, orderPayload);
      
      if (response.data) {
        toast.success('Order placed successfully! Payment confirmation sent to your email.');
        clearCart();
        setShowCheckoutForm(false);
        setOrderData({
          customer_name: '',
          phone: '',
          email: '',
          shipping_address: ''
        });
      }
    } catch (error) {
      console.error('Error placing order:', error);
      if (error.response?.status === 400) {
        toast.error('Payment failed. Please try again.');
      } else {
        toast.error('Failed to place order. Please try again.');
      }
    } finally {
      setIsCheckingOut(false);
    }
  };

  const totalAmount = getCartTotal();
  const deliveryCharge = totalAmount >= 50000 ? 0 : 5000; // Free delivery over ₹500
  const finalAmount = totalAmount + deliveryCharge;

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-16">
            <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h1>
            <p className="text-xl text-gray-600 mb-8">
              Add some homeopathic medicines to your cart to get started.
            </p>
            <Link
              to="/medicine-store"
              className="btn-primary"
            >
              Browse Medicines
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="section-title text-4xl font-bold mb-4">Shopping Cart</h1>
          <p className="text-xl text-gray-600">Review your items and proceed to checkout</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="medical-card">
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                    <div className="text-emerald-600 font-semibold mt-1">
                      {formatPrice(item.price)} each
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Button
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      variant="outline"
                      size="sm"
                      className="w-8 h-8 rounded-full"
                    >
                      <Minus size={14} />
                    </Button>
                    <span className="text-lg font-semibold text-gray-900 min-w-[2rem] text-center">
                      {item.quantity}
                    </span>
                    <Button
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      variant="outline"
                      size="sm"
                      className="w-8 h-8 rounded-full"
                    >
                      <Plus size={14} />
                    </Button>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                    <Button
                      onClick={() => removeFromCart(item.id)}
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 mt-1"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <div className="medical-card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">{formatPrice(totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-semibold">
                    {deliveryCharge === 0 ? 'Free' : formatPrice(deliveryCharge)}
                  </span>
                </div>
                {totalAmount < 50000 && (
                  <div className="text-sm text-emerald-600">
                    Add {formatPrice(50000 - totalAmount)} more for free delivery
                  </div>
                )}
                <hr className="border-gray-200" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-emerald-600">{formatPrice(finalAmount)}</span>
                </div>
              </div>

              {!showCheckoutForm ? (
                <div className="mt-6 space-y-3">
                  <Button
                    onClick={() => setShowCheckoutForm(true)}
                    className="btn-primary w-full"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Proceed to Checkout
                  </Button>
                  <Link
                    to="/medicine-store"
                    className="btn-secondary w-full text-center block"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : null}
            </div>

            {/* Checkout Form */}
            {showCheckoutForm && (
              <div className="medical-card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Checkout Details</h3>
                
                <form onSubmit={handleCheckout} className="space-y-4">
                  <div>
                    <Label htmlFor="customer_name" className="form-label">Full Name *</Label>
                    <Input
                      id="customer_name"
                      name="customer_name"
                      type="text"
                      required
                      value={orderData.customer_name}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone" className="form-label">Phone Number *</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={orderData.phone}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="+91-9876543210"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="form-label">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={orderData.email}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="shipping_address" className="form-label">Shipping Address *</Label>
                    <Textarea
                      id="shipping_address"
                      name="shipping_address"
                      required
                      value={orderData.shipping_address}
                      onChange={handleInputChange}
                      className="form-textarea"
                      placeholder="Enter your complete shipping address..."
                      rows={3}
                    />
                  </div>

                  <div className="bg-teal-50 p-4 rounded-lg">
                    <p className="text-sm text-teal-800">
                      <strong>Note:</strong> This is a mock payment integration. 
                      Your order will be processed, but no actual payment will be charged.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Button
                      type="submit"
                      disabled={isCheckingOut}
                      className="btn-primary w-full"
                    >
                      {isCheckingOut ? (
                        <>
                          <div className="spinner mr-2"></div>
                          Processing Order...
                        </>
                      ) : (
                        <>
                          <CreditCard className="w-5 h-5 mr-2" />
                          Place Order - {formatPrice(finalAmount)}
                        </>
                      )}
                    </Button>
                    
                    <Button
                      type="button"
                      onClick={() => setShowCheckoutForm(false)}
                      variant="outline"
                      className="w-full"
                    >
                      Back to Cart
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Security Notice */}
            <div className="medical-card">
              <h4 className="font-semibold text-gray-900 mb-2">Secure Payment</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• UPI, Cards, Net Banking accepted</li>
                <li>• Cash on Delivery available</li>
                <li>• 100% secure checkout</li>
                <li>• SSL encrypted transactions</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;