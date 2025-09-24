import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Phone, Lock, Users, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import janmitraLogo from '@/assets/janmitra-logo-new.png';

export const CitizenLogin = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    phone: '',
    otp: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOTP = async () => {
    if (!formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please enter your phone number.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    // Simulate OTP sending
    setTimeout(() => {
      setIsLoading(false);
      setStep(2);
      toast({
        title: "OTP Sent",
        description: `OTP has been sent to ${formData.phone}`,
      });
    }, 2000);
  };

  const handleVerifyOTP = async () => {
    if (!formData.otp) {
      toast({
        title: "Missing OTP",
        description: "Please enter the OTP.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Login Successful",
        description: "Welcome to JANMITRA Citizen Portal",
      });
      navigate('/citizen');
    }, 1500);
  };
  
  const handleGoogleLogin = () => {
    setIsLoading(true);
    
    // Simulate Google login
    setTimeout(() => {
      setIsLoading(false);
      
      // Store authentication state
      localStorage.setItem('janmitra-auth', JSON.stringify({
        isAuthenticated: true,
        provider: 'google',
        email: 'user@example.com',
        timestamp: new Date().toISOString()
      }));
      
      toast({
        title: "Google Login Successful",
        description: "Welcome to JANMITRA Citizen Portal",
      });
      
      navigate('/citizen');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          
          <div className="flex items-center justify-center mb-4">
            <img src={janmitraLogo} alt="JANMITRA" className="h-12 w-12 mr-3" />
            <h1 className="text-2xl font-bold text-foreground">JANMITRA</h1>
          </div>
          
          <div className="flex items-center justify-center mb-6">
            <Users className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-xl font-semibold text-foreground">Citizen Portal</h2>
          </div>
        </div>

        {/* Login Form */}
        <Card className="shadow-civic">
          <CardHeader>
            <CardTitle className="text-center">
              {step === 1 ? 'Citizen Login' : 'Verify OTP'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 ? (
              <>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="phone" className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <Button 
                  onClick={handleSendOTP}
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending OTP...' : 'Send OTP'}
                </Button>
                
                <div className="relative my-4">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-muted-foreground/30" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">
                      Or continue with
                    </span>
                  </div>
                </div>
                
                <Button 
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center gap-2"
                  variant="outline"
                  disabled={isLoading}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    <path fill="none" d="M1 1h22v22H1z" />
                  </svg>
                  {isLoading ? 'Signing in...' : 'Sign in with Google'}
                </Button>
              </>
            ) : (
              <>
                <div className="text-center mb-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Lock className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-muted-foreground">
                    Enter the 6-digit OTP sent to
                  </p>
                  <p className="font-semibold">{formData.phone}</p>
                </div>

                <div>
                  <Label htmlFor="otp">OTP</Label>
                  <Input
                    id="otp"
                    placeholder="Enter 6-digit OTP"
                    value={formData.otp}
                    onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                    maxLength={6}
                    className="text-center text-lg tracking-widest"
                  />
                </div>

                <div className="space-y-3">
                  <Button 
                    onClick={handleVerifyOTP}
                    className="w-full"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Verifying...' : 'Verify & Login'}
                  </Button>
                  
                  <Button 
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="w-full"
                  >
                    Back to Login
                  </Button>
                </div>

                <div className="text-center">
                  <Button variant="ghost" size="sm">
                    Didn't receive OTP? Resend
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="text-center text-sm text-muted-foreground">
          <p>For technical support, contact helpdesk</p>
          <p>or call: 1800-XXX-XXXX</p>
        </div>
      </div>
    </div>
  );
};