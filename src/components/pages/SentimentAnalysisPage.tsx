import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { BarChart3, PieChart, FileText, Smile, Frown, Meh } from 'lucide-react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

interface SentimentResult {
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
}

const COLORS = {
  positive: '#10B981',
  negative: '#EF4444',
  neutral: '#6B7280',
};

export function SentimentAnalysisPage() {
  const [inputText, setInputText] = useState('');
  const [results, setResults] = useState<SentimentResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [csvFile, setCsvFile] = useState<File | null>(null);

  // Mock sentiment analysis function
  const analyzeSentiment = (text: string): SentimentResult => {
    const words = text.toLowerCase().split(' ');
    const positiveWords = ['good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'best', 'awesome', 'perfect'];
    const negativeWords = ['bad', 'terrible', 'awful', 'hate', 'worst', 'horrible', 'disgusting', 'poor', 'disappointing'];
    
    let score = 0;
    words.forEach(word => {
      if (positiveWords.includes(word)) score += 1;
      if (negativeWords.includes(word)) score -= 1;
    });
    
    let sentiment: 'positive' | 'negative' | 'neutral';
    let confidence: number;
    
    if (score > 0) {
      sentiment = 'positive';
      confidence = Math.min(0.6 + (score * 0.1), 0.95);
    } else if (score < 0) {
      sentiment = 'negative';
      confidence = Math.min(0.6 + (Math.abs(score) * 0.1), 0.95);
    } else {
      sentiment = 'neutral';
      confidence = 0.5 + Math.random() * 0.3;
    }
    
    return { text, sentiment, confidence };
  };

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    setTimeout(() => {
      const comments = inputText.split('\n').filter(line => line.trim());
      const newResults = comments.map(comment => analyzeSentiment(comment.trim()));
      setResults(newResults);
      setLoading(false);
    }, 1500);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/csv') {
      setCsvFile(file);
      // In a real app, you'd parse the CSV here
      const mockComments = [
        "This service is excellent and very helpful for citizens",
        "The portal is too slow and difficult to navigate",
        "Average experience, could be better but not terrible",
        "I love the new features, makes everything so much easier",
        "Poor design and confusing interface, needs improvement"
      ];
      setInputText(mockComments.join('\n'));
    }
  };

  const getSentimentStats = () => {
    if (results.length === 0) return null;
    
    const stats = results.reduce((acc, result) => {
      acc[result.sentiment]++;
      return acc;
    }, { positive: 0, negative: 0, neutral: 0 });
    
    return Object.entries(stats).map(([sentiment, count]) => ({
      name: sentiment.charAt(0).toUpperCase() + sentiment.slice(1),
      value: count,
      color: COLORS[sentiment as keyof typeof COLORS],
    }));
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return <Smile className="w-4 h-4 text-green-500" />;
      case 'negative': return <Frown className="w-4 h-4 text-red-500" />;
      default: return <Meh className="w-4 h-4 text-gray-500" />;
    }
  };

  const sentimentStats = getSentimentStats();

  return (
    <div className="min-h-screen w-full pt-8 pb-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Sentiment Analysis
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Analyze the sentiment of feedback comments using advanced AI algorithms
            </p>
          </div>

          <div className={sentimentStats ? "grid grid-cols-1 lg:grid-cols-3 gap-6" : "w-full max-w-2xl mx-auto"}>
            {/* Input Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="w-5 h-5 mr-2" />
                  Input Comments
                </CardTitle>
                <CardDescription>
                  Enter comments manually or upload a CSV file
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Tabs defaultValue="manual" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="manual">Manual Input</TabsTrigger>
                    <TabsTrigger value="upload">Upload CSV</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="manual" className="space-y-4">
                    <div>
                      <Label htmlFor="comments">Comments (one per line)</Label>
                      <Textarea
                        id="comments"
                        placeholder="Enter comments, one per line..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        className="min-h-[200px] mt-2"
                      />
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="upload" className="space-y-4">
                    <div>
                      <Label htmlFor="csv-upload">Upload CSV File</Label>
                      <Input
                        id="csv-upload"
                        type="file"
                        accept=".csv"
                        onChange={handleFileUpload}
                        className="mt-2"
                      />
                      {csvFile && (
                        <p className="text-sm text-green-600 mt-2">
                          ✓ File uploaded: {csvFile.name}
                        </p>
                      )}
                    </div>
                  </TabsContent>
                </Tabs>
                
                <Button
                  onClick={handleAnalyze}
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
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Analyze Sentiment
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Results Overview */}
            {sentimentStats && (
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="w-5 h-5 mr-2" />
                    Live Sentiment Dashboard
                  </CardTitle>
                  <CardDescription>
                    Real-time sentiment analysis results with interactive visualizations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-center">Sentiment Distribution</h3>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsPieChart>
                            <Pie
                              data={sentimentStats}
                              cx="50%"
                              cy="50%"
                              outerRadius={90}
                              innerRadius={40}
                              dataKey="value"
                              label={(props) => {
                                const { name, percent } = props as { name: string; percent?: number };
                                return percent !== undefined ? `${name}: ${(percent * 100).toFixed(0)}%` : name;
                              }}
                              labelLine={false}
                            >
                              {sentimentStats.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value, name) => [`${value} comments`, name]} />
                          </RechartsPieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-4 text-center">Analysis Summary</h3>
                      <div className="space-y-4">
                        <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                          <div className="text-3xl font-bold text-slate-900">{results.length}</div>
                          <div className="text-sm text-slate-600">Total Comments Analyzed</div>
                        </div>
                        {sentimentStats.map((stat) => (
                          <div key={stat.name} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                            <span className="text-sm font-medium flex items-center">
                              {getSentimentIcon(stat.name.toLowerCase())}
                              <span className="ml-2">{stat.name}</span>
                            </span>
                            <div className="text-right">
                              <div className="font-bold" style={{ color: stat.color }}>{stat.value}</div>
                              <div className="text-xs text-slate-500">
                                {Math.round((stat.value / results.length) * 100)}%
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Charts Section */}
          {sentimentStats && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Detailed Sentiment Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={sentimentStats} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                          dataKey="name" 
                          tick={{ fontSize: 12 }}
                          axisLine={{ stroke: '#e0e0e0' }}
                        />
                        <YAxis />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#f8fafc', 
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }}
                        />
                        <Bar 
                          dataKey="value" 
                          fill="#3B82F6"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="w-5 h-5 mr-2" />
                    Key Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
                      <div className="text-4xl font-bold text-blue-600 mb-2">{results.length}</div>
                      <div className="text-sm text-slate-600 font-medium">Comments Processed</div>
                    </div>
                    
                    <div className="space-y-3">
                      {sentimentStats.map((stat) => (
                        <div key={stat.name} className="p-4 rounded-lg border-l-4" style={{ borderLeftColor: stat.color }}>
                          <div className="flex justify-between items-center">
                            <span className="font-medium flex items-center">
                              {getSentimentIcon(stat.name.toLowerCase())}
                              <span className="ml-2">{stat.name} Sentiment</span>
                            </span>
                            <div className="text-right">
                              <div className="text-lg font-bold" style={{ color: stat.color }}>
                                {Math.round((stat.value / results.length) * 100)}%
                              </div>
                              <div className="text-xs text-slate-500">{stat.value} comments</div>
                            </div>
                          </div>
                          <div className="mt-2 bg-gray-200 rounded-full h-2">
                            <div 
                              className="h-2 rounded-full transition-all duration-500"
                              style={{ 
                                width: `${(stat.value / results.length) * 100}%`,
                                backgroundColor: stat.color 
                              }}
                            />
                          </div>
                        </div>
                      ))}
                      </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Individual Results */}
          {results.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Individual Results</CardTitle>
                <CardDescription>
                  Detailed sentiment analysis for each comment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {results.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="p-4 rounded-lg border bg-slate-50"
                    >
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                        <p className="text-sm flex-1 sm:pr-4 break-words">{result.text}</p>
                        <div className="flex items-center space-x-2 flex-shrink-0">
                          {getSentimentIcon(result.sentiment)}
                          <Badge
                            variant="outline"
                            style={{
                              borderColor: COLORS[result.sentiment],
                              color: COLORS[result.sentiment],
                            }}
                          >
                            {result.sentiment.charAt(0).toUpperCase() + result.sentiment.slice(1)}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <span className="text-xs text-gray-500">
                          Confidence: {(result.confidence * 100).toFixed(1)}%
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}