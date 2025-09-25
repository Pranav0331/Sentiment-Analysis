import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { FileText, Sparkles, Copy, CheckCircle, AlertTriangle, TrendingDown, Brain } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SummaryResult {
  overallSummary: string;
  keyPoints: string[];
  problemHighlights: string[];
  negativePoints: string[];
  sentiment: 'positive' | 'negative' | 'mixed';
  confidence: number;
}

export function AISummaryPage() {
  const [inputText, setInputText] = useState(`
The new government portal has received mixed reviews from users. Many citizens appreciate the digital transformation and find the online services convenient. The application process has been simplified, making it more accessible for elderly users. However, several users have complained about slow loading times and frequent system crashes during peak hours.

Customer service representatives have been helpful, but the response time for queries needs improvement. The user interface is modern but some features are not intuitive. Citizens have suggested adding more payment options and improving mobile responsiveness.

Overall, while the initiative is praised for bringing government services online, technical issues and user experience problems need urgent attention. The system shows promise but requires significant improvements to meet citizen expectations.

Some users have reported difficulties in document upload functionality. The search feature works well for finding specific services. Multi-language support has been appreciated by non-English speaking users. Security measures seem robust, which has increased user confidence in digital transactions.

The feedback mechanism is good but processing of suggestions is slow. Citizens want faster grievance resolution and better status tracking for their applications. The portal has potential but needs refinement based on user feedback.
  `);
  const [summary, setSummary] = useState<SummaryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generateSummary = () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    
    setTimeout(() => {
      // Mock AI summary generation
      const mockSummary: SummaryResult = {
        overallSummary: "The government portal receives mixed feedback with appreciation for digital transformation and service accessibility, but faces significant challenges with technical performance, user experience, and response times. While security and multi-language support are praised, urgent improvements are needed in system stability, loading speeds, and user interface intuitiveness to meet citizen expectations.",
        keyPoints: [
          "Digital transformation initiative is generally appreciated by citizens",
          "Simplified application process benefits elderly and less tech-savvy users",
          "Multi-language support increases accessibility for diverse user base",
          "Security measures have increased user confidence in digital transactions",
          "Good feedback mechanism exists for collecting user suggestions"
        ],
        problemHighlights: [
          "Frequent system crashes during peak usage hours",
          "Slow loading times affecting user experience",
          "Non-intuitive user interface elements causing confusion",
          "Document upload functionality experiencing technical issues",
          "Slow processing of user suggestions and feedback"
        ],
        negativePoints: [
          "System performance issues during high traffic periods",
          "Poor response time for customer service queries",
          "Limited payment options available to users",
          "Mobile responsiveness needs significant improvement",
          "Slow grievance resolution and status tracking system"
        ],
        sentiment: 'mixed',
        confidence: 0.82
      };
      
      setSummary(mockSummary);
      setLoading(false);
    }, 2000);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({
        title: "Copied to clipboard",
        description: "Summary has been copied to your clipboard.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Could not copy to clipboard.",
        variant: "destructive",
      });
    }
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'negative': return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default: return <TrendingDown className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-50 border-green-200';
      case 'negative': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    }
  };

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              AI Summary Generator
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Generate intelligent summaries from large volumes of feedback comments
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Input Comments
                </CardTitle>
                <CardDescription>
                  Paste your bulk comments here for AI analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Enter multiple comments or feedback text here..."
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[300px]"
                />
                
                <div className="flex justify-between items-center text-sm text-slate-500">
                  <span>Characters: {inputText.length}</span>
                  <span>Words: {inputText.trim().split(/\s+/).filter(word => word.length > 0).length}</span>
                </div>
                
                <Button
                  onClick={generateSummary}
                  disabled={!inputText.trim() || loading}
                  className="w-full"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"
                      />
                      Generating Summary...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      Generate AI Summary
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Results Section */}
            <div className="space-y-6">
              {summary ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-6"
                >
                  {/* Overall Summary */}
                  <Card className="border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="flex items-center">
                          <Sparkles className="w-5 h-5 mr-2 text-blue-600" />
                          <span className="text-blue-900">Executive Summary</span>
                        </CardTitle>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(summary.overallSummary)}
                          className="ml-2"
                        >
                          {copied ? (
                            <CheckCircle className="w-4 h-4" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge className={`${getSentimentColor(summary.sentiment)}`}>
                          {getSentimentIcon(summary.sentiment)}
                          <span className="ml-1 capitalize">{summary.sentiment}</span>
                        </Badge>
                        <span className="text-sm text-slate-500">
                          Confidence: {(summary.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-white p-4 rounded-lg border">
                        <p className="text-slate-800 leading-relaxed text-base font-medium">
                        {summary.overallSummary}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Key Points */}
                  <Card className="border-l-4 border-l-green-500 bg-gradient-to-r from-green-50 to-emerald-50">
                    <CardHeader>
                      <CardTitle className="flex items-center text-green-600">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        ✅ Positive Highlights
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {summary.keyPoints.map((point, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="flex items-start p-3 bg-white rounded-lg shadow-sm"
                          >
                            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs font-bold">{index + 1}</span>
                            </div>
                            <p className="text-slate-700 font-medium">{point}</p>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Problem Highlights */}
                  <Card className="border-l-4 border-l-amber-500 bg-gradient-to-r from-amber-50 to-yellow-50">
                    <CardHeader>
                      <CardTitle className="flex items-center text-amber-600">
                        <AlertTriangle className="w-5 h-5 mr-2" />
                        ⚠️ Areas for Improvement
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {summary.problemHighlights.map((problem, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="flex items-start p-3 bg-white rounded-lg shadow-sm"
                          >
                            <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs font-bold">!</span>
                            </div>
                            <p className="text-slate-700 font-medium">{problem}</p>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Negative Points */}
                  <Card className="border-l-4 border-l-red-500 bg-gradient-to-r from-red-50 to-rose-50">
                    <CardHeader>
                      <CardTitle className="flex items-center text-red-600">
                        <TrendingDown className="w-5 h-5 mr-2" />
                        🚨 Critical Issues
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {summary.negativePoints.map((point, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="flex items-start p-3 bg-white rounded-lg shadow-sm"
                          >
                            <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0 mt-0.5">
                              <span className="text-white text-xs font-bold">×</span>
                            </div>
                            <p className="text-slate-700 font-medium">{point}</p>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ) : (
                <Card className="h-96">
                  <CardContent className="h-full flex items-center justify-center">
                    <div className="text-center text-slate-500">
                      <Brain className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                      <p className="text-lg font-medium mb-2">No summary generated yet</p>
                      <p className="text-sm">Enter your comments and click "Generate AI Summary"</p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}