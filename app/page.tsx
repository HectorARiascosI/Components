import VerticalStepper from '@/components/VerticalStepper';
import HorizontalStepper from '@/components/HorizontalStepper';
import ProgressCard from '@/components/ProgressCard';
import PaymentForm from '@/components/PaymentForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Multi-Step Form UI</h1>
        <p className="text-gray-500 mb-8">Production-ready onboarding, authentication & payment components — Next.js + Tailwind CSS</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vertical Stepper */}
          <VerticalStepper />
          
          {/* Right Column */}
          <div className="space-y-8">
            {/* Horizontal Stepper */}
            <HorizontalStepper />
            
            {/* Progress Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ProgressCard />
              <PaymentForm />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
