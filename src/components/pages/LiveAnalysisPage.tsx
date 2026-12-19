import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Activity, Smile, Frown, Meh, TrendingUp, ChartBar as BarChart3, Upload } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Cell, Legend } from 'recharts';

interface LiveComment {
  id: number;
  text: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  timestamp: Date;
  confidence: number;
}

interface SentimentData {
  time: string;
  positive: number;
  negative: number;
  neutral: number;
}

const mockCsvData = [
  "The government portal is excellent and user-friendly",
  "Service is very slow and needs improvement", 
  "Average experience, nothing special",
  "Great initiative for digital governance",
  "Poor customer service and technical issues",
  "The interface is clean and intuitive",
  "Frequent system downtime is frustrating",
  "Good step towards digital transformation",
  "Loading time is too long",
  "Helpful support team and quick responses"
];

export function LiveAnalysisPage() {
  const [liveInput, setLiveInput] = useState('');
  const [currentSentiment, setCurrentSentiment] = useState<'positive' | 'negative' | 'neutral' | null>(null);
  const [comments, setComments] = useState<LiveComment[]>([]);
  const [overallStats, setOverallStats] = useState({ positive: 0, negative: 0, neutral: 0 });
  const [chartData, setChartData] = useState<SentimentData[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock sentiment analysis
  const analyzeSentiment = (text: string): { sentiment: 'positive' | 'negative' | 'neutral'; confidence: number } => {
    const textLower = text.toLowerCase();
    const words = textLower.split(/\s+/);
    const positiveWords = [
      'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'best', 'awesome', 'perfect', 'helpful', 'clean', 'intuitive', 'quick', 'responsive', 'friendly', 'improved', 'improvement', 'happy', 'satisfied', 'positive', 'enjoy', 'enjoyed', 'enjoying', 'success', 'successful', 'fast', 'efficient', 'reliable', 'supportive', 'convenient', 'easy', 'smooth', 'recommend', 'liked', 'like', 'appreciate', 'appreciated', 'appreciating'
    ];
    const negativeWords = [
      'bad', 'terrible', 'awful', 'hate', 'worst', 'horrible', 'poor', 'slow', 'frustrating', 'issues', 'problems', 'downtime', 'unwell', 'sick', 'ill', 'pain', 'sad', 'angry', 'disappointed', 'delay', 'delayed', 'long', 'loading', 'unreliable', 'broken', 'error', 'fail', 'failure', 'unhappy', 'unsatisfied', 'negative', 'complain', 'complained', 'complaining', 'problem', 'problems', 'difficult', 'hard', 'confusing', 'not working', 'not reliable', 'not helpful', 'not intuitive', 'not friendly', 'not improved', 'not improvement', 'not good', 'not happy', 'not satisfied', 'not in a good mood', 'not in good mood', 'not in mood', 'not positive', 'not fast', 'not efficient', 'not easy', 'not smooth', 'not recommend', 'dislike', 'disliked', 'disliking', 'hate', 'hated', 'hating'
    ];

    // Phrase-based negative detection (prioritize phrases)
    const negativePhrases = [
      'not good', 'not happy', 'not satisfied', 'not in a good mood', 'not in good mood', 'not in mood', 'feeling unwell', 'feeling sick', 'feeling ill', 'very slow', 'too long', 'not working', 'not reliable', 'not helpful', 'not intuitive', 'not friendly', 'not improved', 'not improvement', 'does not work', 'did not work', 'never works', 'always fails', 'keeps failing', 'keeps breaking', 'never loads', 'always slow', 'always down', 'never available', 'not positive', 'not fast', 'not efficient', 'not easy', 'not smooth', 'not recommend', 'do not recommend', 'would not recommend', 'cannot recommend', 'dislike', 'hate', 'problem with', 'issue with', 'confusing to use', 'hard to use', 'difficult to use'
    ];

    let score = 0;
    // Phrase detection first
    negativePhrases.forEach(phrase => {
      if (textLower.includes(phrase)) score -= 3;
    });
    // Word detection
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
    return { sentiment, confidence };
  };

  // Real-time analysis of typed input
  useEffect(() => {
    if (liveInput.trim()) {
      setIsAnalyzing(true);
      const timer = setTimeout(() => {
        const result = analyzeSentiment(liveInput);
        setCurrentSentiment(result.sentiment);
        setIsAnalyzing(false);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setCurrentSentiment(null);
      setIsAnalyzing(false);
    }
  }, [liveInput]);

  // Process CSV data on component mount
  useEffect(() => {
    const processedComments: LiveComment[] = mockCsvData.map((text, index) => {
      const result = analyzeSentiment(text);
      return {
        id: index,
        text,
        sentiment: result.sentiment,
        timestamp: new Date(Date.now() - (mockCsvData.length - index) * 60000),
        confidence: result.confidence
      };
    });

    setComments(processedComments);

    // Calculate overall stats
    const stats = processedComments.reduce((acc, comment) => {
      acc[comment.sentiment]++;
      return acc;
    }, { positive: 0, negative: 0, neutral: 0 });

    setOverallStats(stats);

    // Generate chart data (simulated time series)
    const timeData: SentimentData[] = [];
    let cumulative = { positive: 0, negative: 0, neutral: 0 };
    
    processedComments.forEach((comment, index) => {
      cumulative[comment.sentiment]++;
      if (index % 2 === 0) { // Every other comment for smoother chart
        timeData.push({
          time: `${Math.floor(index / 2) + 1}`,
          ...cumulative
        });
      }
    });

    setChartData(timeData);
  }, []);

  const handleSubmitComment = () => {
    if (!liveInput.trim()) return;
    
    const result = analyzeSentiment(liveInput);
    const newComment: LiveComment = {
      id: comments.length,
      text: liveInput,
      sentiment: result.sentiment,
      timestamp: new Date(),
      confidence: result.confidence
    };

    setComments(prev => [newComment, ...prev.slice(0, 9)]);
    setOverallStats(prev => ({
      ...prev,
      [result.sentiment]: prev[result.sentiment] + 1
    }));

    setLiveInput('');
    setCurrentSentiment(null);
  };

  const getSentimentIcon = (sentiment: string | null) => {
    switch (sentiment) {
      case 'positive': return <Smile className="w-6 h-6 text-green-500" />;
      case 'negative': return <Frown className="w-6 h-6 text-red-500" />;
      case 'neutral': return <Meh className="w-6 h-6 text-gray-500" />;
      default: return <Activity className="w-6 h-6 text-gray-400" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800 border-green-200';
      case 'negative': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const barChartData = [
    { name: 'Positive', value: overallStats.positive, color: '#10B981' },
    { name: 'Negative', value: overallStats.negative, color: '#EF4444' },
    { name: 'Neutral', value: overallStats.neutral, color: '#6B7280' },
  ];

  return (
    <div className="min-h-screen w-full pt-8 pb-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Live Comments Analysis
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Real-time sentiment analysis as you type and comprehensive CSV data insights
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Live Input Section */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="w-5 h-5 mr-2" />
                  Live Input
                </CardTitle>
                <CardDescription>
                  Type a comment to see real-time sentiment analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Input
                    placeholder="Type your comment here..."
                    value={liveInput}
                    onChange={(e) => setLiveInput(e.target.value)}
                    className="text-base"
                  />
                  
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSentiment || 'empty'}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center justify-center h-16 rounded-lg border-2 border-dashed border-slate-200"
                    >
                      {isAnalyzing ? (
                        <div className="flex items-center text-slate-500">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-slate-300 border-t-slate-600 rounded-full mr-2"
                          />
                          Analyzing...
                        </div>
                      ) : currentSentiment ? (
                        <div className="flex items-center space-x-3">
                          {getSentimentIcon(currentSentiment)}
                          <span className="font-medium capitalize text-slate-700">
                            {currentSentiment}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-400">Sentiment will appear here</span>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <Button
                    onClick={handleSubmitComment}
                    disabled={!liveInput.trim()}
                    className="w-full"
                  >
                    Submit Comment
                  </Button>
                </div>

                <Separator />

                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
                  <Activity className="w-12 h-12 mx-auto mb-3 text-blue-500" />
                  <h3 className="font-semibold text-slate-900 mb-2">Live Analysis Active</h3>
                  <p className="text-sm text-slate-600">
                    Type comments above to see real-time sentiment analysis
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Overall Statistics */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Overall Sentiment Analysis
                  </CardTitle>
                  <CardDescription>
                    Analysis of all processed comments from CSV data
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    {Object.entries(overallStats).map(([sentiment, count]) => (
                      <div key={sentiment} className="text-center p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg">
                        <div className="text-3xl font-bold text-slate-900">{count}</div>
                        <div className="flex items-center justify-center mt-1">
                          {getSentimentIcon(sentiment)}
                          <span className="ml-2 capitalize text-slate-600">{sentiment}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                          dataKey="name" 
                          tick={{ fontSize: 12 }}
                          axisLine={{ stroke: '#e0e0e0' }}
                        />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#f8fafc', 
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }}
                        />
                        <Bar 
                          dataKey="value" 
                          radius={[6, 6, 0, 0]}
                        >
                          {barChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Sentiment Trend Analysis
                  </CardTitle>
                  <CardDescription>
                    How sentiment has evolved throughout the feedback collection
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                          dataKey="time" 
                          tick={{ fontSize: 12 }}
                          axisLine={{ stroke: '#e0e0e0' }}
                        />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#f8fafc', 
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px'
                          }}
                        />
                        <Legend />
                        <Line 
                          type="monotone" 
                          dataKey="positive" 
                          stroke="#10B981" 
                          strokeWidth={3}
                          dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                          name="Positive"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="negative" 
                          stroke="#EF4444" 
                          strokeWidth={3}
                          dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }}
                          name="Negative"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="neutral" 
                          stroke="#6B7280" 
                          strokeWidth={3}
                          dot={{ fill: '#6B7280', strokeWidth: 2, r: 4 }}
                          name="Neutral"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* All Comments Table */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                All Comments Analysis
              </CardTitle>
              <CardDescription>
                Complete analysis of all comments from the uploaded dataset
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {comments.map((comment, index) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 p-4 bg-slate-50 rounded-lg"
                  >
                    <div className="flex-1 sm:pr-4 min-w-0">
                      <p className="text-slate-800 mb-2 break-words">{comment.text}</p>
                      <div className="flex items-center space-x-2 text-xs text-slate-500">
                        <span>{comment.timestamp.toLocaleTimeString()}</span>
                        <span>•</span>
                        <span>Confidence: {(comment.confidence * 100).toFixed(1)}%</span>
                      </div>
                    </div>
                    <div className="flex items-center flex-shrink-0">
                      {getSentimentIcon(comment.sentiment)}
                      <Badge className={`ml-2 ${getSentimentColor(comment.sentiment)}`}>
                        {comment.sentiment}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}