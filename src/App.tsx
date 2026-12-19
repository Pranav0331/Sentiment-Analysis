import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { HomePage } from '@/components/pages/HomePage';
import { SentimentAnalysisPage } from '@/components/pages/SentimentAnalysisPage';
import { WordCloudPage } from '@/components/pages/WordCloudPage';
import { AISummaryPage } from '@/components/pages/AISummaryPage';
import { LiveAnalysisPage } from '@/components/pages/LiveAnalysisPage';
import { AboutPage } from '@/components/pages/AboutPage';

export type PageType = 'home' | 'sentiment' | 'wordcloud' | 'summary' | 'live' | 'about';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'sentiment':
        return <SentimentAnalysisPage />;
      case 'wordcloud':
        return <WordCloudPage />;
      case 'summary':
        return <AISummaryPage />;
      case 'live':
        return <LiveAnalysisPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="w-full pt-16">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;