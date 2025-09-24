import { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Camera, MapPin, Mic, Send, FileText, Upload, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';
import janmitraLogo from '@/assets/janmitra-logo-new.png';

export const GuestComplaintFlow = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(1);
  const [complaint, setComplaint] = useState({
    title: '',
    description: '',
    location: '',
    media: null as File | null,
    category: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoUploaded, setPhotoUploaded] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);

  const handleMediaCapture = () => {
    // Trigger the hidden file input
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      // Check if the file is an image
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid File Type",
          description: "Please upload an image file (jpg, png, etc.)",
          variant: "destructive"
        });
        return;
      }

      setComplaint(prev => ({ ...prev, media: file }));
      setPhotoUploaded(true);
      
      // Generate AI report based on the image
      generateAIReport(file);
      
      toast({
        title: "Photo Uploaded",
        description: "Your photo has been added to the complaint",
      });
    }
  };

  const generateAIReport = (file: File) => {
    // Simulate AI report generation with geolocation
    setTimeout(() => {
      // Get current location (in a real implementation, this would use the browser's geolocation API)
      const mockLocation = {
        latitude: 28.6139,
        longitude: 77.2090,
        address: "Market Area, Delhi, India"
      };
      
      const currentDate = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      const currentTime = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
      
      const mockReport = `JANMITRA AI Analysis Report

Issue Detected: Waste Management/Garbage Accumulation
Severity: High
Estimated Impact: Public health hazard, environmental pollution
Recommended Department: Sanitation and Waste Management
Priority Level: High

Location Information:
Address: ${mockLocation.address}
Coordinates: ${mockLocation.latitude}, ${mockLocation.longitude}
Report Generated: ${currentDate} at ${currentTime}

Analysis Details:
The image shows significant garbage accumulation and waste disposal issues near a market area. 
This poses serious health risks including:
- Breeding ground for disease vectors (mosquitoes, flies)
- Contamination of surrounding area
- Foul odor affecting nearby businesses and pedestrians
- Potential for waterlogging and drainage blockage

Recommended Action:
Immediate cleanup required with proper waste segregation and disposal.
Based on similar cases, this type of issue should be addressed within 2-3 days.

Impact Assessment:
This issue affects approximately 200-300 people daily including market vendors, 
shoppers, and residents in the immediate vicinity.`;
      
      setAiReport(mockReport);
    }, 1500);
  };

  const handleLocationDetect = () => {
    // Simulate location detection
    setComplaint(prev => ({ ...prev, location: "Current Location Detected" }));
    toast({
      title: "Location Added",
      description: "Your current location has been added",
    });
  };

  const handleVoiceRecord = () => {
    // Simulate voice recording
    toast({
      title: "Voice Recording",
      description: "Voice recording feature will be available soon",
    });
  };

  const handleSubmit = async () => {
    if (!complaint.title || !complaint.description || !complaint.media) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields and upload a photo",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    // In a real implementation, you would upload the file to a server
    // and send the complaint data along with the AI report
    
    // Simulate complaint submission
    setTimeout(() => {
      setIsSubmitting(false);
      const complaintNumber = `JM${Date.now().toString().slice(-6)}`;
      
      // Store the AI report in localStorage to access it on the success page
      if (aiReport) {
        localStorage.setItem('janmitra-ai-report', aiReport);
      }
      
      toast({
        title: "Complaint Submitted",
        description: `Your complaint number is ${complaintNumber}`,
      });
      navigate(`/guest/complaint-success/${complaintNumber}`);
    }, 2000);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Camera className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Capture Evidence</h3>
              <p className="text-muted-foreground mb-6">Take a photo or video of the issue</p>
            </div>
            
            <div className="space-y-4">
              {/* Hidden file input */}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
              
              {!photoUploaded ? (
                <Button 
                  onClick={handleMediaCapture}
                  className="w-full h-16 text-lg"
                  variant="outline"
                >
                  <Camera className="h-6 w-6 mr-2" />
                  Take Photo/Video
                </Button>
              ) : (
                <div className="border rounded-md p-4 relative">
                  <div className="flex items-center">
                    <div className="bg-muted/30 rounded-md p-2 mr-3">
                      <FileText className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1 truncate">
                      <p className="font-medium text-sm">{complaint.media?.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {complaint.media ? `${(complaint.media.size / 1024).toFixed(2)} KB` : ''}
                      </p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-8 w-8 p-0" 
                      onClick={() => {
                        setComplaint(prev => ({ ...prev, media: null }));
                        setPhotoUploaded(false);
                        setAiReport(null);
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
              
              {aiReport && (
                <div className="border rounded-md p-4 bg-muted/10">
                  <h4 className="font-semibold text-base mb-3 flex items-center text-primary">
                    <FileText className="h-5 w-5 mr-2 text-primary" />
                    AI Analysis Report
                  </h4>
                  
                  {/* Formatted report with sections */}
                  <div className="space-y-4 text-sm">
                    {/* Main details section */}
                    <div className="space-y-2">
                      {aiReport.split('\n\n').map((section, index) => {
                        if (index === 0) {
                          // Skip the title as we already have it
                          return null;
                        } else if (section.startsWith('Issue Detected:') || 
                                  section.startsWith('Location Information:') || 
                                  section.startsWith('Analysis Details:') || 
                                  section.startsWith('Recommended Action:') || 
                                  section.startsWith('Impact Assessment:')) {
                          // This is a section header
                          const [header, ...content] = section.split('\n');
                          return (
                            <div key={index} className="space-y-1">
                              <h5 className="font-semibold text-primary-foreground bg-primary/90 px-2 py-1 rounded text-sm">
                                {header}
                              </h5>
                              <div className="pl-2 space-y-1">
                                {content.map((line, i) => (
                                  <p key={i} className={line.startsWith('-') ? "pl-2" : ""}>
                                    {line}
                                  </p>
                                ))}
                              </div>
                            </div>
                          );
                        } else {
                          // Regular content
                          return (
                            <div key={index} className="pl-2">
                              {section.split('\n').map((line, i) => (
                                <p key={i}>{line}</p>
                              ))}
                            </div>
                          );
                        }
                      })}
                    </div>
                  </div>
                  
                  <div className="mt-4 flex justify-end">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        // Print functionality
                        const printWindow = window.open('', '_blank');
                        if (printWindow) {
                          printWindow.document.write(`
                            <html>
                              <head>
                                <title>AI Analysis Report</title>
                                <style>
                                  body { font-family: Arial, sans-serif; line-height: 1.6; padding: 20px; }
                                  h1 { color: #1e40af; }
                                  h2 { color: #1e40af; background-color: #f3f4f6; padding: 8px; border-radius: 4px; }
                                  .section { margin-bottom: 20px; }
                                  .content { margin-left: 15px; }
                                  .list-item { margin-left: 15px; }
                                </style>
                              </head>
                              <body>
                                <h1>JANMITRA AI Analysis Report</h1>
                                <div>
                                  ${aiReport.split('\n\n').map((section, index) => {
                                    if (index === 0) return ''; // Skip title
                                    
                                    if (section.startsWith('Issue Detected:') || 
                                        section.startsWith('Location Information:') || 
                                        section.startsWith('Analysis Details:') || 
                                        section.startsWith('Recommended Action:') || 
                                        section.startsWith('Impact Assessment:')) {
                                      const [header, ...content] = section.split('\n');
                                      return `
                                        <div class="section">
                                          <h2>${header}</h2>
                                          <div class="content">
                                            ${content.map(line => 
                                              line.startsWith('-') 
                                                ? `<div class="list-item">• ${line.substring(2)}</div>` 
                                                : `<div>${line}</div>`
                                            ).join('')}
                                          </div>
                                        </div>
                                      `;
                                    } else {
                                      return `
                                        <div class="section">
                                          ${section.split('\n').map(line => `<div>${line}</div>`).join('')}
                                        </div>
                                      `;
                                    }
                                  }).join('')}
                                </div>
                              </body>
                            </html>
                          `);
                          printWindow.document.close();
                          printWindow.print();
                        }
                      }}
                    >
                      Print Report
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Add Location</h3>
              <p className="text-muted-foreground mb-6">Where is this issue located?</p>
            </div>
            
            <div className="space-y-4">
              <Button 
                onClick={handleLocationDetect}
                className="w-full h-16 text-lg"
                variant="outline"
              >
                <MapPin className="h-6 w-6 mr-2" />
                Use Current Location
              </Button>
              
              <div>
                <Label htmlFor="location">Or enter address manually</Label>
                <Input
                  id="location"
                  placeholder="Enter the address"
                  value={complaint.location}
                  onChange={(e) => setComplaint(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>
              
              <div className="flex space-x-3">
                <Button 
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1"
                >
                  Back
                </Button>
                <Button 
                  onClick={() => setStep(3)}
                  className="flex-1"
                  disabled={!complaint.location}
                >
                  Continue
                </Button>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Send className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Describe the Issue</h3>
              <p className="text-muted-foreground mb-6">Provide details about the problem</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Issue Title</Label>
                <Input
                  id="title"
                  placeholder="Brief title of the issue"
                  value={complaint.title}
                  onChange={(e) => setComplaint(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the issue in detail..."
                  rows={4}
                  value={complaint.description}
                  onChange={(e) => setComplaint(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              
              <Button 
                onClick={handleVoiceRecord}
                className="w-full"
                variant="outline"
              >
                <Mic className="h-4 w-4 mr-2" />
                Record Voice Description
              </Button>
              
              <div className="flex space-x-3">
                <Button 
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1"
                >
                  Back
                </Button>
                <Button 
                  onClick={handleSubmit}
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
                </Button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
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
          
          <h2 className="text-xl font-semibold text-foreground mb-2">Guest Reporter</h2>
          <p className="text-sm text-muted-foreground">Step {step} of 3</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Step Content */}
        <Card className="shadow-civic">
          <CardContent className="p-6">
            {renderStep()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};