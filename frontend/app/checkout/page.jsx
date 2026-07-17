'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { 
    ChevronLeft, 
    ArrowRight, 
    CreditCard, 
    ShieldCheck, 
    ChevronRight,
    Loader2,
    Banknote,
    Check,
    Lock,
    AlertCircle
} from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import StripePaymentForm from '../components/StripePaymentForm';

// Initialize Stripe with the environment variable
const STRIPE_PK = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = loadStripe(STRIPE_PK);

const CustomInput = ({ label, name, value, onChange, error, placeholder }) => {
    return (
        <div className="space-y-2">
            <label className="block text-[11px] font-bold text-zinc-900 uppercase tracking-widest pl-1">
                {label}
            </label>
            <div className="relative group">
                <input
                    type="text"
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className={`block px-6 py-4 w-full text-[15px] font-normal text-zinc-800 bg-white border appearance-none focus:outline-none focus:ring-0 transition-all duration-300 rounded-2xl placeholder:text-zinc-400 ${error ? 'border-red-400 focus:border-red-500' : 'border-neutral-100 focus:border-black'}`}
                />
                {error && <p className="text-[9px] font-medium text-red-400 uppercase tracking-widest mt-1.5 pl-2">{error}</p>}
            </div>
        </div>
    );
};

const CustomSelect = ({ label, options, name, value, onChange, error }) => {
    return (
        <div className="space-y-2">
            <label className="block text-[11px] font-bold text-zinc-900 uppercase tracking-widest pl-1">
                {label}
            </label>
            <div className="relative group">
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={`block px-6 py-4 w-full text-[15px] font-normal text-zinc-800 bg-white border appearance-none focus:outline-none focus:ring-0 transition-all duration-300 rounded-2xl ${error ? 'border-red-400 focus:border-red-500' : 'border-neutral-100 focus:border-black'}`}
                >
                    <option value="" disabled className="text-zinc-200">Select City</option>
                    {options.map((option, idx) => (
                        <option key={idx} value={option} className="text-zinc-800 font-normal">{option}</option>
                    ))}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-300">
                    <ChevronLeft size={16} className="-rotate-90" />
                </div>
                {error && <p className="text-[9px] font-medium text-red-400 uppercase tracking-widest mt-1.5 pl-2">{error}</p>}
            </div>
        </div>
    );
};

export default function CheckoutPage() {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const router = useRouter();
    const stripeFormRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [clientSecret, setClientSecret] = useState('');
    const [paymentError, setPaymentError] = useState(null);
    const [fieldErrors, setFieldErrors] = useState({});
    const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' or 'cod'
    const [currentStep, setCurrentStep] = useState(1); // 1: Shipping, 2: Payment
    const [globalPaymentError, setGlobalPaymentError] = useState('');

    useEffect(() => {
        document.title = "Secure Checkout | Zara Store";
    }, []);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        phone: ''
    });

    const cities = ['Lahore', 'Karachi', 'Islamabad', 'Faisalabad', 'Multan', 'Rawalpindi', 'Gujranwala', 'Peshawar', 'Quetta', 'Sialkot'];

    const [hasFetchedSecret, setHasFetchedSecret] = useState(false);
    const [isHydrated, setIsHydrated] = useState(false);
    const [isPaymentComplete, setIsPaymentComplete] = useState(false);

    // Handle Hydration
    useEffect(() => {
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (!isHydrated) return; // Wait for hydration

        if (cartItems.length === 0) {
            router.push('/cart');
            return;
        }

        // Only fetch if we need card payment and haven't fetched yet
        if (paymentMethod === 'card' && !hasFetchedSecret) {
            const total = getCartTotal();
            
            fetch('/api/create-payment-intent', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ amount: total })
            })
            .then(res => {
                const contentType = res.headers.get("content-type");
                if (contentType && contentType.indexOf("application/json") !== -1) {
                    return res.json();
                } else {
                    throw new Error("Server returned non-JSON response");
                }
            })
            .then(data => {
                if (data.clientSecret) {
                    setClientSecret(data.clientSecret);
                    setHasFetchedSecret(true);
                } else {
                    setPaymentError(data.error || 'Invalid response from payment server.');
                }
            })
            .catch(err => {
                console.error('Payment intent error:', err);
                setPaymentError('Failed to initialize secure gateway.');
            });
        }
    }, [cartItems, getCartTotal, router, paymentMethod, hasFetchedSecret, isHydrated]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (fieldErrors[name]) {
            setFieldErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const validateStep1 = () => {
        const errors = {};
        const fields = ['firstName', 'lastName', 'address', 'city', 'phone'];
        let isValid = true;
        
        for (const field of fields) {
            if (!formData[field]) {
                errors[field] = 'Required';
                isValid = false;
            }
        }
        
        setFieldErrors(errors);
        
        if (!isValid) {
            // Scroll to the first error
            const firstErrorField = fields.find(f => errors[f]);
            const element = document.getElementsByName(firstErrorField)[0];
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                element.focus();
            }
        }
        
        return isValid;
    };

    const handlePlaceOrder = async (e) => {
        if (e) e.preventDefault();
        setGlobalPaymentError('');

        if (paymentMethod === 'card') {
            if (!isPaymentComplete) {
                setGlobalPaymentError('Please complete your card details above.');
                return;
            }
            if (stripeFormRef.current) {
                setLoading(true);
                const success = await stripeFormRef.current.submit();
                if (!success) setLoading(false);
            }
        } else {
            setLoading(true);
            setTimeout(() => {
                clearCart();
                router.push('/order-success');
            }, 1500);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="bg-[#FAF9F6] min-h-screen pt-28 pb-40 font-inter flex flex-col items-center justify-center">
                <div className="text-center space-y-6">
                    <p className="text-[14px] font-medium uppercase tracking-widest text-zinc-400">Your cart is empty</p>
                    <Link href="/products" className="btn-animate inline-block px-10 py-5 bg-black text-white text-[10px] font-medium uppercase tracking-[0.3em] rounded-full shadow-lg">
                        Browse Products
                    </Link>
                </div>
            </div>
        );
    }

    const renderCodPayment = () => {
        return (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
                <div className="p-8 bg-zinc-50/50 border border-zinc-100 rounded-[24px] flex items-start gap-6">
                    <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center shadow-lg">
                        <Banknote size={24} />
                    </div>
                    <div className="space-y-2">
                        <p className="text-[14px] font-medium uppercase tracking-widest text-black">Cash on Delivery</p>
                        <p className="text-[11px] text-zinc-400 leading-relaxed max-w-xs uppercase tracking-widest">
                            Pay when your package arrives at your doorstep. Please ensure you have <span className="text-black font-medium">${getCartTotal()}</span> ready.
                        </p>
                    </div>
                </div>
                <div className="flex justify-center">
                    <button 
                        onClick={handlePlaceOrder}
                        disabled={loading}
                        className="px-14 py-4 bg-black text-white text-[10px] font-medium uppercase tracking-[0.4em] rounded-full shadow-lg hover:bg-white hover:text-black border border-black transition-all duration-500 disabled:opacity-50 active:scale-95"
                    >
                        {loading ? "Confirming Order..." : "Confirm & Place Order"}
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-[#FAF9F6] min-h-screen pt-28 pb-40 font-inter text-black">
            <div className="container mx-auto px-6 lg:px-20 max-w-7xl">
                
                <div className="flex flex-col items-center justify-center mb-12 mt-4 text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-playfair italic font-medium text-zinc-900 tracking-tight leading-none mb-4">
                        Checkout
                    </h1>
                    <div className="flex items-center justify-center w-full max-w-sm gap-4 mb-4">
                        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-zinc-400"></div>
                        <div className="w-2 h-2 rotate-45 bg-zinc-800 outline outline-offset-2 outline-1 outline-zinc-300"></div>
                        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-zinc-400"></div>
                    </div>
                    <span className="text-[10px] md:text-xs font-semibold tracking-[0.4em] text-zinc-600 uppercase">
                        Secure Editorial Purchase
                    </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                    
                    <div className="lg:col-span-8">
                        <div className="space-y-12">
                            
                            {/* STEP 1: SHIPPING DETAILS */}
                            <div className="bg-white border border-neutral-100 p-10 shadow-sm space-y-10">
                                <div className="flex items-center gap-6">
                                    <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center text-[14px] font-bold shadow-xl">
                                        01
                                    </div>
                                    <p className="text-[14px] font-black uppercase tracking-[0.4em] text-black">Shipping Details</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <CustomInput label="First Name" name="firstName" value={formData.firstName} onChange={handleInputChange} error={fieldErrors.firstName} placeholder="John" />
                                    <CustomInput label="Last Name" name="lastName" value={formData.lastName} onChange={handleInputChange} error={fieldErrors.lastName} placeholder="Doe" />
                                    <div className="md:col-span-2">
                                        <CustomInput label="Shipping Address" name="address" value={formData.address} onChange={handleInputChange} error={fieldErrors.address} placeholder="123 Luxury Street, Apt 4B" />
                                    </div>
                                    <CustomSelect label="City" options={cities} name="city" value={formData.city} onChange={handleInputChange} error={fieldErrors.city} />
                                    <CustomInput label="Phone Number" name="phone" value={formData.phone} onChange={handleInputChange} error={fieldErrors.phone} placeholder="+92 300 1234567" />
                                    
                                    {currentStep === 1 && (
                                        <div className="md:col-span-2 pt-10 flex justify-center">
                                            <button 
                                                onClick={() => { if (validateStep1()) setCurrentStep(2); }}
                                                className="px-14 py-4 bg-black text-white text-[10px] font-medium uppercase tracking-[0.4em] rounded-full shadow-lg hover:bg-white hover:text-black border border-black transition-all duration-500 active:scale-95"
                                            >
                                                Continue to Payment
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* STEP 2: PAYMENT METHOD */}
                            {currentStep === 2 && (
                                <div className="bg-white border border-neutral-100 p-10 shadow-sm space-y-10 animate-in fade-in slide-in-from-bottom-10 duration-700">
                                    <div className="flex items-center gap-6 pb-6 border-b border-gray-50">
                                        <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center text-[14px] font-bold shadow-xl">
                                            02
                                        </div>
                                        <p className="text-[14px] font-black uppercase tracking-[0.4em] text-black">Payment Method</p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row gap-4">
                                        <button 
                                            onClick={() => setPaymentMethod('card')}
                                            className={`flex-1 flex items-center justify-center gap-4 py-6 border transition-all rounded-2xl ${paymentMethod === 'card' ? 'border-black bg-black text-white shadow-2xl' : 'border-neutral-100 bg-gray-50/50 text-zinc-400 hover:border-black hover:bg-white'}`}
                                        >
                                            <CreditCard size={20} />
                                            <span className="text-[11px] font-black uppercase tracking-[0.2em] leading-none">Card Payment</span>
                                        </button>
                                        <button 
                                            onClick={() => setPaymentMethod('cod')}
                                            className={`flex-1 flex items-center justify-center gap-4 py-6 border transition-all rounded-2xl ${paymentMethod === 'cod' ? 'border-black bg-black text-white shadow-2xl' : 'border-neutral-100 bg-gray-50/50 text-zinc-400 hover:border-black hover:bg-white'}`}
                                        >
                                            <Banknote size={20} />
                                            <span className="text-[11px] font-black uppercase tracking-[0.2em] leading-none">Cash on Delivery</span>
                                        </button>
                                    </div>

                                    <div className="p-2 min-h-[250px] pt-4 mt-8 border-t border-gray-50">
                                        {paymentMethod === 'card' ? (
                                            paymentError ? (
                                                <div className="flex flex-col items-center justify-center py-20 bg-white border border-gray-100 rounded-2xl text-center px-4">
                                                    <p className="text-[12px] font-medium uppercase tracking-widest text-red-500 mb-2">Payment Error</p>
                                                    <p className="text-[10px] text-zinc-400">{paymentError}</p>
                                                </div>
                                            ) : !clientSecret ? (
                                                <div className="flex flex-col items-center justify-center py-20 bg-white border border-gray-100 rounded-2xl text-center px-4">
                                                    <Loader2 className="w-8 h-8 animate-spin text-zinc-200 mb-4" />
                                                    <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest">Initializing Secure Gateway...</p>
                                                </div>
                                            ) : (
                                                <div className="space-y-10">
                                                    <Elements stripe={stripePromise} options={{ 
                                                        clientSecret,
                                                        appearance: {
                                                            theme: 'flat',
                                                            rules: {
                                                                '.Footer': { display: 'none !important' },
                                                                '.Terms': { display: 'none !important' },
                                                                '.Link': { display: 'none !important' },
                                                                '.Link-button': { display: 'none !important' },
                                                                '.Link-link': { display: 'none !important' },
                                                                '.LinkAutofill': { display: 'none !important' },
                                                                '.LinkAutofill-button': { display: 'none !important' },
                                                                '.PoweredBy': { display: 'none !important' },
                                                                '.Input--button': { display: 'none !important' }
                                                            }
                                                        }
                                                    }}>
                                                        <StripePaymentForm 
                                                            ref={stripeFormRef}
                                                            clientSecret={clientSecret}
                                                            isStep1Complete={true}
                                                            onCardComplete={(complete) => {
                                                                setIsPaymentComplete(complete);
                                                                if (complete) setGlobalPaymentError('');
                                                            }}
                                                            onSuccess={() => { router.push('/order-success'); }}
                                                            onLoading={setLoading}
                                                            onValidate={validateStep1}
                                                            hideButton={true}
                                                        />
                                                    </Elements>
                                                    
                                                    {globalPaymentError && (
                                                        <div className="flex items-center gap-2 text-red-500 bg-red-50/50 p-4 rounded-xl animate-in fade-in slide-in-from-left-2">
                                                            <AlertCircle size={16} />
                                                            <p className="text-[10px] font-bold uppercase tracking-widest">{globalPaymentError}</p>
                                                        </div>
                                                    )}

                                                    <div className="flex justify-center">
                                                        <button 
                                                            onClick={handlePlaceOrder}
                                                            disabled={loading}
                                                            className="px-14 py-4 bg-black text-white text-[10px] font-medium uppercase tracking-[0.4em] rounded-full shadow-lg hover:bg-white hover:text-black border border-black transition-all duration-500 disabled:opacity-50 active:scale-95"
                                                        >
                                                            {loading ? "Processing Order..." : "Confirm & Pay Now"}
                                                        </button>
                                                    </div>
                                                </div>
                                            )
                                        ) : (
                                            renderCodPayment()
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT: SUMMARY */}
                    <div className="lg:col-span-4 lg:sticky lg:top-32">
                        <div className="bg-white border border-gray-100 p-10 space-y-10 shadow-sm">
                            <div className="space-y-2 text-center pb-8 border-b border-gray-100">
                                <h3 className="text-[16px] font-black uppercase tracking-[0.4em] text-black">Order Summary</h3>
                                <p className="text-[11px] font-bold text-zinc-700 uppercase tracking-widest">Premium Logistics & Secure Checkout</p>
                            </div>
                            
                            <div className="space-y-8 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                                {cartItems.map((item) => (
                                    <div key={item.id} className="flex gap-6 group">
                                        <div className="relative w-20 h-24 bg-[#F9F9F9] overflow-hidden flex-shrink-0 rounded-2xl border border-gray-100">
                                            <Image src={item.thumbnail || item.images?.[0]} alt={item.title} fill sizes="80px" quality={60} className="object-cover transition-transform group-hover:scale-110 duration-700" />
                                        </div>
                                        <div className="flex flex-col justify-center flex-1">
                                            <p className="text-[14px] font-black text-black uppercase tracking-tight leading-tight mb-2">{item.title}</p>
                                            <div className="flex justify-between items-center">
                                                <span className="text-[12px] text-zinc-500 font-bold uppercase tracking-widest">Qty {item.quantity}</span>
                                                <span className="text-[16px] font-black text-black">${(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-6 pt-8 border-t border-gray-50">
                                <div className="flex justify-between items-center text-[11px] font-bold text-zinc-900 uppercase tracking-[0.2em]">
                                    <span>Subtotal</span>
                                    <span className="text-black font-black text-[13px]">${getCartTotal()}</span>
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-bold text-zinc-900 uppercase tracking-[0.2em]">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-black text-[11px]">Complimentary</span>
                                </div>
                                <div className="flex justify-between items-center text-[11px] font-bold text-zinc-900 uppercase tracking-[0.2em]">
                                    <span>Taxes</span>
                                    <span className="text-black font-black text-[13px]">$0.00</span>
                                </div>
                                
                                <div className="pt-8 mt-6 border-t-2 border-black">
                                    <div className="flex justify-between items-end">
                                        <div className="space-y-1">
                                            <span className="block text-[12px] font-black uppercase tracking-[0.3em] text-black">Total Amount</span>
                                            <span className="block text-[9px] font-bold text-zinc-600 uppercase tracking-widest">All inclusive</span>
                                        </div>
                                        <span className="text-3xl font-black text-black tracking-tighter leading-none">${getCartTotal()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
