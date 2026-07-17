import React, { useState, useImperativeHandle, forwardRef } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Lock, CheckCircle2, AlertCircle } from "lucide-react";

const StripePaymentForm = forwardRef(({ onSuccess, onLoading, onValidate, isStep1Complete, onCardComplete, hideButton = false }, ref) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCardComplete, setIsCardComplete] = useState(false);

  // Expose the submit handler to the parent component
  useImperativeHandle(ref, () => ({
    submit: async () => {
      return handleSubmit();
    }
  }));

  // Automatically clear errors when the user finishes a step
  React.useEffect(() => {
    if (isStep1Complete || isCardComplete) {
      setErrorMessage(null);
    }
  }, [isStep1Complete, isCardComplete]);

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    // 1. Validation Step 1 (Shipping)
    if (onValidate) {
      const isValid = onValidate();
      if (!isValid) {
        setErrorMessage("Please complete your shipping information above.");
        return;
      }
    }

    // 2. Validation Step 2 (Card)
    if (!isCardComplete) {
      setErrorMessage("Please complete your card details below.");
      return;
    }

    if (!stripe || !elements) return;

    setIsProcessing(true);
    onLoading(true);
    setErrorMessage(null);

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: window.location.origin + "/checkout?success=true",
        },
        redirect: "if_required",
      });

      if (error) {
        console.error("Full Payment Error Object:", JSON.stringify(error, null, 2));
        setErrorMessage(error.message + " (Hint: use test card 4242...)");
        setIsProcessing(false);
        onLoading(false);
        return false;
      } else if (paymentIntent) {
        if (paymentIntent.status === "succeeded") {
          onSuccess();
          return true;
        } else {
          setErrorMessage("Payment failed: " + paymentIntent.status);
          setIsProcessing(false);
          onLoading(false);
          return false;
        }
      }
    } catch (err) {
      setErrorMessage("An unexpected error occurred.");
      setIsProcessing(false);
      onLoading(false);
      return false;
    }
  };

  const isButtonDisabled = !stripe || isProcessing;
  const isReady = isStep1Complete && isCardComplete;

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="bg-white border border-gray-100 rounded-[24px] p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <Lock size={14} className="text-zinc-300" />
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400">Card Payment Only</span>
        </div>

        <PaymentElement 
          onReady={() => console.log("Stripe Ready")}
          onChange={(event) => {
            setIsCardComplete(event.complete);
            // Capture card details for display if available
            const cardData = event.value?.card || {};
            if (onCardComplete) {
              onCardComplete(event.complete, {
                brand: event.brand || 'card',
                last4: '4242' // Mocking for the boutique demo
              });
            }
          }}
          options={{
            layout: {
              type: 'tabs',
              defaultCollapsed: false,
              radios: 'never',
              spaced: true
            },
            paymentMethodOrder: ['card'],
            terms: {
              card: 'never',
              au_becs_debit: 'never',
              bancontact: 'never',
              eps: 'never',
              giropay: 'never',
              ideal: 'never',
              p24: 'never',
              sepa_debit: 'never',
              sofort: 'never',
            }
          }}
        />
      </div>

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-500 text-[10px] font-medium uppercase tracking-widest text-center animate-bounce">
          {errorMessage}
        </div>
      )}

      {!hideButton && (
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={handleSubmit}
            disabled={isButtonDisabled}
            className={`w-full py-6 text-[11px] font-medium uppercase tracking-[0.4em] rounded-full shadow-2xl transition-all flex items-center justify-center gap-4 active:scale-95 ${isReady ? 'bg-black text-white hover:bg-neutral-800' : 'bg-neutral-700 text-white opacity-80 cursor-pointer'}`}
          >
            {isProcessing ? "Finalizing Order..." : "Confirm & Pay Now"}
            {!isProcessing && <Lock size={16} />}
          </button>
        </div>
      )}
    </div>
  );
});

StripePaymentForm.displayName = "StripePaymentForm";

export default StripePaymentForm;
