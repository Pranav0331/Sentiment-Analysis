import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Cloud, Sparkles, TrendingUp, Hash } from 'lucide-react';

interface WordFrequency {
  word: string;
  count: number;
  size: number;
  color: string;
}

const COLORS = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6',
  '#06B6D4', '#84CC16', '#F97316', '#EC4899', '#6366F1'
];

const COMMON_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 
  'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had',
  'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might',
  'this', 'that', 'these', 'those', 'i', 'me', 'my', 'you', 'your', 'he', 'him',
  'his', 'she', 'her', 'it', 'its', 'we', 'us', 'our', 'they', 'them', 'their'
]);

export function WordCloudPage() {
  const [inputText, setInputText] = useState(`
This service is excellent and provides great value for citizens.
The government portal needs improvement in user experience.
Digital services are transforming how we interact with administration.
Customer service quality has improved significantly over the years.
The application process should be simplified for better accessibility.
Technology integration makes government services more efficient.
User feedback helps improve the overall service quality.
Online platforms provide convenient access to government services.
Service delivery needs to be faster and more reliable.
Digital transformation is essential for modern governance.
  `);
  const [wordFrequencies, setWordFrequencies] = useState<WordFrequency[]>([]);
  const [loading, setLoading] = useState(false);

  const generateWordCloud = () => {
    if (!inputText.trim()) return;
    
    setLoading(true);
    
    setTimeout(() => {
      const words = inputText
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .split(/\s+/)
        .filter(word => word.length > 2 && !COMMON_WORDS.has(word));

      const wordCount: { [key: string]: number } = {};
      words.forEach(word => {
        wordCount[word] = (wordCount[word] || 0) + 1;
      });

      const sortedWords = Object.entries(wordCount)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 50);

      const maxCount = sortedWords[0]?.[1] || 1;
      const minSize = 12;
      const maxSize = 48;

      const frequencies: WordFrequency[] = sortedWords.map(([word, count], index) => ({
        word,
        count,
        size: minSize + ((count / maxCount) * (maxSize - minSize)),
        color: COLORS[index % COLORS.length],
      }));

      setWordFrequencies(frequencies);
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    if (inputText.trim()) {
      generateWordCloud();
    }
  }, []);

  const getTopWords = () => {
    return wordFrequencies.slice(0, 10);
  };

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
              Word Cloud Generator
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Visualize the most frequent keywords from feedback comments
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Input Section */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Hash className="w-5 h-5 mr-2" />
                    Input Text
                  </CardTitle>
                  <CardDescription>
                    Enter your comments to generate a word cloud
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Enter your text here..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="min-h-[200px]"
                  />
                  
                  <Button
                    onClick={generateWordCloud}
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
                        Generating...
                      </>
                    ) : (
                      <>
                        <Cloud className="w-4 h-4 mr-2" />
                        Generate Word Cloud
                      </>
                    )}
                  </Button>

                  {wordFrequencies.length > 0 && (
                    <div className="mt-6">
                      <h3 className="font-semibold text-slate-900 mb-3 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        Top Keywords
                      </h3>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {getTopWords().map((word, index) => (
                          <div key={word.word} className="flex justify-between items-center">
                            <span className="text-sm font-medium text-slate-700">
                              {index + 1}. {word.word}
                            </span>
                            <Badge variant="outline" style={{ borderColor: word.color, color: word.color }}>
                              {word.count}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Word Cloud Visualization */}
            <div className="lg:col-span-2">
              <Card className="h-full min-h-[400px] sm:min-h-[500px] lg:min-h-[600px]">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Word Cloud Visualization
                  </CardTitle>
                  <CardDescription>
                    Interactive visualization of keyword frequency
                  </CardDescription>
                </CardHeader>
                <CardContent className="h-full">
                  {wordFrequencies.length > 0 ? (
                    <div className="h-full min-h-[400px] flex items-center justify-center p-8 overflow-hidden">
                      <div className="word-cloud-container w-full flex flex-wrap items-start justify-center gap-2 mt-2">
                        {getTopWords().map((word, index) => (
                          <motion.div
                            key={word.word}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.05, type: "spring", stiffness: 100 }}
                            whileHover={{ scale: 1.2, zIndex: 10, transition: { duration: 0.2 } }}
                            className="cursor-pointer font-bold select-none whitespace-nowrap"
                            style={{
                              fontSize: `${word.size}px`,
                              color: word.color,
                              textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
                              transform: `rotate(${(index % 5 - 2) * 15}deg)`,
                            }}
                            title={`"${word.word}" appears ${word.count} times`}
                          >
                            {word.word}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center">
                      <div className="text-center text-slate-500">
                        <Cloud className="w-16 h-16 mx-auto mb-4 text-slate-300" />
                        <p className="text-lg font-medium mb-2">No word cloud generated yet</p>
                        <p className="text-sm">Enter some text and click "Generate Word Cloud" to get started</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>

      <style>
        {`
          .word-cloud-container {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-wrap: wrap;
          }
        `}
      </style>
    </div>
  );
}