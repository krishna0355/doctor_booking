import React, { useState, useEffect } from 'react';
import { ShoppingCart, Plus, Minus, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const MedicineStorePage = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, isInCart, getCartItem, updateQuantity } = useCart();

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    try {
      const response = await axios.get(`${API}/medicines`);
      setMedicines(response.data);
    } catch (error) {
      console.error('Error fetching medicines:', error);
      toast.error('Failed to load medicines');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (medicine) => {
    addToCart(medicine);
    toast.success(`${medicine.name} added to cart!`);
  };

  const handleQuantityChange = (medicineId, change) => {
    const cartItem = getCartItem(medicineId);
    if (cartItem) {
      const newQuantity = cartItem.quantity + change;
      if (newQuantity > 0) {
        updateQuantity(medicineId, newQuantity);
      } else {
        updateQuantity(medicineId, 0); // This will remove the item
        toast.info('Item removed from cart');
      }
    }
  };

  const formatPrice = (priceInPaise) => {
    return `₹${(priceInPaise / 100).toFixed(0)}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="spinner mb-4"></div>
          <p className="text-gray-600">Loading medicines...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-title text-4xl font-bold mb-4">
            Online Medicine Store
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Authentic homeopathic medicines sourced from trusted pharmacies. 
            Fast delivery in 2-5 business days across India.
          </p>
        </div>

        {/* Store Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="medical-card text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Ordering</h3>
            <p className="text-gray-600">Simple online ordering with secure checkout</p>
          </div>
          <div className="medical-card text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Authentic Quality</h3>
            <p className="text-gray-600">Genuine medicines from certified manufacturers</p>
          </div>
          <div className="medical-card text-center">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <div className="text-white font-bold text-sm">2-5</div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast Delivery</h3>
            <p className="text-gray-600">Quick delivery across India in 2-5 business days</p>
          </div>
        </div>

        {/* Medicine Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {medicines.map((medicine) => {
            const cartItem = getCartItem(medicine.id);
            const quantity = cartItem ? cartItem.quantity : 0;

            return (
              <div key={medicine.id} className="medicine-card">
                <div className="relative">
                  <img
                    src={medicine.image_url}
                    alt={medicine.name}
                    className="medicine-image"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-sm font-semibold text-emerald-700">In Stock</span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{medicine.name}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{medicine.description}</p>
                  
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-3xl font-bold text-emerald-600">
                      {formatPrice(medicine.price)}
                    </div>
                    <div className="text-sm text-gray-500">10g globules</div>
                  </div>

                  {quantity === 0 ? (
                    <Button
                      onClick={() => handleAddToCart(medicine)}
                      className="btn-primary w-full flex items-center justify-center space-x-2"
                    >
                      <ShoppingCart size={18} />
                      <span>Add to Cart</span>
                    </Button>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-center justify-center space-x-4">
                        <Button
                          onClick={() => handleQuantityChange(medicine.id, -1)}
                          variant="outline"
                          size="sm"
                          className="w-10 h-10 rounded-full"
                        >
                          <Minus size={16} />
                        </Button>
                        <span className="text-lg font-semibold text-gray-900 min-w-[2rem] text-center">
                          {quantity}
                        </span>
                        <Button
                          onClick={() => handleQuantityChange(medicine.id, 1)}
                          variant="outline"
                          size="sm"
                          className="w-10 h-10 rounded-full"
                        >
                          <Plus size={16} />
                        </Button>
                      </div>
                      <div className="text-center text-sm text-emerald-600 font-medium">
                        Added to cart • Total: {formatPrice(medicine.price * quantity)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Information Section */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="medical-card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Ordering Information</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>All medicines are sourced from certified homeopathic pharmacies</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Free delivery on orders above ₹500</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Cash on delivery available for all orders</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>You can order without consultation for common remedies</span>
              </li>
            </ul>
          </div>

          <div className="medical-card">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Delivery & Returns</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Standard delivery: 2-5 business days</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Express delivery available in select cities</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Easy returns within 15 days of purchase</span>
              </li>
              <li className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0"></div>
                <span>Customer support available 9 AM - 7 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 medical-card">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Frequently Asked Questions</h3>
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Can I order medicines without consultation?</h4>
              <p className="text-gray-700">Yes, you can order common homeopathic remedies without consultation. However, we recommend consulting Dr. Bijay Laxmi for personalized treatment.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">How long does delivery take?</h4>
              <p className="text-gray-700">Standard delivery takes 2-5 business days across India. Express delivery is available in select cities for faster delivery.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Are the medicines authentic?</h4>
              <p className="text-gray-700">Yes, all our medicines are sourced from certified homeopathic pharmacies and manufacturers with proper quality certifications.</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h4>
              <p className="text-gray-700">We accept all major payment methods including UPI, credit/debit cards, net banking, and cash on delivery.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicineStorePage;