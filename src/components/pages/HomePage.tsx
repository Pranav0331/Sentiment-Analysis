import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  ArrowRight, 
  BarChart3, 
  Cloud, 
  FileText, 
  Activity,
  Sparkles,
  Users,
  TrendingUp,
  Shield
} from 'lucide-react';
import type { PageType } from '@/App';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

const features = [
  {
    id: 'sentiment' as PageType,
    title: 'AI Sentiment Analysis',
    description: 'Understand feedback sentiment instantly with advanced AI algorithms',
    icon: BarChart3,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'wordcloud' as PageType,
    title: 'Word Cloud Generator',
    description: 'Discover most frequent keywords in visual format',
    icon: Cloud,
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'summary' as PageType,
    title: 'AI Summary',
    description: 'Summarize large volumes of comments quickly and accurately',
    icon: FileText,
    color: 'from-green-500 to-teal-500',
  },
  {
    id: 'live' as PageType,
    title: 'Live Feedback Analysis',
    description: 'Track sentiment in real-time as feedback comes in',
    icon: Activity,
    color: 'from-orange-500 to-red-500',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const handleFeatureClick = (page: PageType) => {
    onNavigate(page);
  };

  const handleGetStarted = () => {
    onNavigate('sentiment');
  };

  const handleLearnMore = () => {
    onNavigate('about');
  };

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative w-full pt-16 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-cyan-600/20" />
        <motion.div 
          className="absolute inset-0 bg-grid-pattern opacity-5"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                SIH Hackathon 2025 Project
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
                AI-powered{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                  Sentiment Analysis
                </span>
                <br />
                for eConsultation Feedback
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                Turning public feedback into actionable insights for smarter governance
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                size="lg"
                onClick={handleGetStarted}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={handleLearnMore}
                className="border-2 border-slate-300 hover:border-blue-500 text-slate-700 hover:text-blue-600 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                Learn More
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-16 h-16 bg-blue-500/20 rounded-full blur-xl"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/4 w-24 h-24 bg-purple-500/20 rounded-full blur-xl"
          animate={{
            y: [0, 15, 0],
            x: [0, -15, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
        />
      </section>

      {/* Features Section */}
      <section className="w-full py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Powerful Features for Smart Analysis
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive suite of AI-powered tools to analyze, visualize, and understand public feedback
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <Card 
                    className="h-full cursor-pointer group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm"
                    onClick={() => handleFeatureClick(feature.id)}
                  >
                    <CardHeader>
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} p-4 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-slate-600 text-base leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Scrolling Banner */}
      <section className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 overflow-hidden">
        <motion.div
          className="whitespace-nowrap"
          animate={{ x: ['100%', '-100%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <span className="text-lg font-medium mx-8">
            🏛️ Draft legislations open for consultation – Share your feedback now! 
          </span>
          <span className="text-lg font-medium mx-8">
            📊 AI-powered sentiment analysis for better governance decisions
          </span>
          <span className="text-lg font-medium mx-8">
            🔍 Real-time feedback processing and insights generation
          </span>
        </motion.div>
      </section>

      {/* Trusted By Section */}
      <section className="w-full py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Powered by AI for Smart Governance
            </h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Advanced machine learning algorithms ensure accurate sentiment analysis and meaningful insights for policy makers
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Users, number: '10K+', label: 'Comments Analyzed' },
              { icon: TrendingUp, number: '95%', label: 'Accuracy Rate' },
              { icon: Activity, number: '<1s', label: 'Processing Time' },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="p-6"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">{stat.number}</div>
                  <div className="text-slate-600 font-medium">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <span className="ml-3 text-xl font-bold">eConsult AI</span>
              </div>
              <p className="text-slate-400 mt-2">This portal is a prototype for SIH Hackathon 2025</p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              {['About', 'Contact', 'GitHub', 'LinkedIn'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}