import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, Home, FileText, Printer, FileBarChart } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import janmitraLogo from '@/assets/janmitra-logo-new.png';

export const GuestComplaintSuccess = () => {
  const navigate = useNavigate();
  const { complaintNumber } = useParams();
  const [aiReport, setAiReport] = useState<string | null>(null);
  
  useEffect(() => {
    // Retrieve the AI report from localStorage
    const report = localStorage.getItem('janmitra-ai-report');
    if (report) {
      setAiReport(report);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-success/5 to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <img src={janmitraLogo} alt="JANMITRA" className="h-12 w-12 mr-3" />
            <h1 className="text-2xl font-bold text-foreground">JANMITRA</h1>
          </div>
        </div>

        {/* Success Card */}
        <Card className="shadow-civic border-success/20">
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="h-12 w-12 text-success" />
            </div>
            
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Complaint Submitted!</h2>
              <p className="text-muted-foreground mb-4">
                Your complaint has been successfully registered
              </p>
              
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <div className="text-sm text-muted-foreground mb-1">Complaint Number</div>
                <div className="text-2xl font-bold text-primary">{complaintNumber}</div>
              </div>
              
              <p className="text-sm text-muted-foreground">
                Your complaint will be reviewed by local authorities. 
                Save this complaint number for future reference.
              </p>
            </div>
            
            {aiReport && (
              <div className="border rounded-md p-4 bg-muted/10 text-left mb-6">
                <h4 className="font-semibold text-base mb-3 flex items-center text-primary">
                  <FileBarChart className="h-5 w-5 mr-2 text-primary" />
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
                                h2 { color: #1e40af; margin-bottom: 20px; }
                                h3 { color: #1e40af; background-color: #f3f4f6; padding: 8px; border-radius: 4px; }
                                .section { margin-bottom: 20px; }
                                .content { margin-left: 15px; }
                                .list-item { margin-left: 15px; }
                              </style>
                            </head>
                            <body>
                              <h1>JANMITRA AI Analysis Report</h1>
                              <h2>Complaint Number: ${complaintNumber}</h2>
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
                                        <h3>${header}</h3>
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
                    <Printer className="h-4 w-4 mr-2" />
                    Print Report
                  </Button>
                </div>
              </div>
            )}
            
            <div className="space-y-3">
              <Button 
                onClick={() => navigate('/')}
                className="w-full"
              >
                <Home className="h-4 w-4 mr-2" />
                Return to Home
              </Button>
              
              <Button 
                onClick={() => navigate('/guest/complaint-flow')}
                variant="outline"
                className="w-full"
              >
                <FileText className="h-4 w-4 mr-2" />
                Submit Another Complaint
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Help Text */}
        <div className="text-center text-sm text-muted-foreground">
          <p>For support, contact: 1800-XXX-XXXX</p>
        </div>
      </div>
    </div>
  );
};