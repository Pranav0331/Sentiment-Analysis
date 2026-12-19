import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  Info, 
  Target, 
  Lightbulb, 
  CheckCircle, 
  Mail, 
  Github, 
  Linkedin, 
  ExternalLink,
  Users,
  Settings,
  BarChart3,
  Brain
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function AboutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for your feedback. We'll get back to you soon.",
      });
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1500);
  };

  const processSteps = [
    {
      icon: Users,
      title: "Data Collection",
      description: "Gather feedback comments from eConsultation portals and government platforms"
    },
    {
      icon: Brain,
      title: "AI Processing",
      description: "Apply advanced NLP and machine learning algorithms for sentiment analysis"
    },
    {
      icon: BarChart3,
      title: "Insights Generation",
      description: "Generate actionable insights including summaries, word clouds, and trends"
    },
    {
      icon: Settings,
      title: "Decision Support",
      description: "Provide data-driven recommendations for policy makers and administrators"
    }
  ];

  return (
    <div className="min-h-screen w-full pt-8 pb-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              About Our Project
            </h1>
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
              AI-powered sentiment analysis solution for eConsultation feedback, developed for 
              Smart India Hackathon 2025 to enhance digital governance and citizen engagement.
            </p>
          </div>

          {/* Problem Statement */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-blue-600">
                  <Info className="w-6 h-6 mr-3" />
                  Problem Statement
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-700 leading-relaxed">
                  Government eConsultation portals receive thousands of citizen feedback comments 
                  daily. Manual analysis of this feedback is time-consuming, inconsistent, and 
                  often fails to capture the true sentiment and key insights needed for informed 
                  policy decisions.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Traditional methods lack the ability to:
                </p>
                <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
                  <li>Process large volumes of comments efficiently</li>
                  <li>Identify sarcastic or nuanced sentiments</li>
                  <li>Generate comprehensive summaries</li>
                  <li>Provide real-time sentiment tracking</li>
                  <li>Extract actionable insights for policy makers</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-green-600">
                  <Target className="w-6 h-6 mr-3" />
                  Our Solution
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-700 leading-relaxed">
                  We developed an advanced AI-powered sentiment analysis system that automatically 
                  processes citizen feedback to provide meaningful insights for government decision-making.
                </p>
                <p className="text-slate-700 leading-relaxed">
                  Our platform offers:
                </p>
                <ul className="list-disc list-inside text-slate-700 space-y-2 ml-4">
                  <li>Intelligent sentiment classification with high accuracy</li>
                  <li>Advanced sarcasm and context detection</li>
                  <li>Real-time analysis and live feedback processing</li>
                  <li>Automated summary generation with key insights</li>
                  <li>Interactive visualizations and word clouds</li>
                  <li>Comprehensive reporting for policy makers</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Process Flow */}
          <Card className="mb-16">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center text-purple-600">
                <Lightbulb className="w-6 h-6 mr-3" />
                How Our System Works
              </CardTitle>
              <CardDescription>
                A comprehensive 4-step process for transforming raw feedback into actionable insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {processSteps.map((step, index) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="relative w-16 h-16 mx-auto mb-4">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {index + 1}
                        </div>
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Expected Outcomes */}
          <Card className="mb-16">
            <CardHeader>
              <CardTitle className="flex items-center text-amber-600">
                <CheckCircle className="w-6 h-6 mr-3" />
                Expected Outcomes & Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-slate-900 mb-4">For Government Agencies</h3>
                  <ul className="space-y-3">
                    {[
                      "95% reduction in manual analysis time",
                      "Enhanced policy decision-making with data-driven insights",
                      "Real-time monitoring of public opinion trends",
                      "Improved citizen satisfaction through responsive governance",
                      "Cost-effective scalable solution for large datasets"
                    ].map((outcome, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-4">For Citizens</h3>
                  <ul className="space-y-3">
                    {[
                      "Faster response to citizen concerns and feedback",
                      "Transparent governance through data-driven policies", 
                      "Better public services based on analyzed feedback",
                      "Increased confidence in digital governance platforms",
                      "More effective participation in policy consultations"
                    ].map((outcome, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-700">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Form & Social Links */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Us
                </CardTitle>
                <CardDescription>
                  Have questions or feedback about our project? We'd love to hear from you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your thoughts, suggestions, or questions..."
                      rows={5}
                      required
                    />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                        />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Connect With Us</CardTitle>
                <CardDescription>
                  Follow our project development and connect with our team
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => window.open('https://github.com', '_blank')}
                >
                  <Github className="w-5 h-5 mr-3" />
                  View Source Code
                  <ExternalLink className="w-4 h-4 ml-auto" />
                </Button>

                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => window.open('https://linkedin.com', '_blank')}
                >
                  <Linkedin className="w-5 h-5 mr-3" />
                  LinkedIn Profile
                  <ExternalLink className="w-4 h-4 ml-auto" />
                </Button>

                <Separator />

                <div className="text-center text-sm text-slate-600 space-y-2">
                  <p><strong>Smart India Hackathon 2025</strong></p>
                  <p>Team: AI Governance Solutions</p>
                  <p>Problem Statement ID: SIH2025_AI_001</p>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 text-center">
                  <p className="text-sm text-slate-700 font-medium mb-2">
                    🏆 Committed to Digital India
                  </p>
                  <p className="text-xs text-slate-600">
                    Building innovative solutions for transparent and efficient governance
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Footer Disclaimer */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-200">
              <Info className="w-5 h-5 text-blue-600 mr-2" />
              <span className="text-blue-800 font-medium">
                This portal is a prototype developed for Smart India Hackathon 2025
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}