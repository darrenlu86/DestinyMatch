import { useState } from "react";
import MarriageAnalysisForm from "../components/marriage-analysis-form";
import AnalysisResults from "../components/analysis-results";
import LoadingSpinner from "../components/loading-spinner";
import { AnalysisResult } from "@shared/schema";

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setIsLoading(false);
    setError(null);
  };

  const handleNewAnalysis = () => {
    setAnalysisResult(null);
    setError(null);
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-dark-charcoal to-deep-brown">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="chinese-pattern absolute inset-0"></div>
        <div className="relative z-10 container mx-auto px-4 py-8 text-center">
          <h1 className="text-4xl md:text-6xl font-decorative text-chinese-gold mb-4 drop-shadow-lg">
            阿民師看命理
          </h1>
          <p className="text-xl md:text-2xl text-cream font-medium tracking-wide">
            傳統八字合婚命理分析
          </p>
          <div className="mt-6 w-32 h-1 bg-gradient-to-r from-transparent via-chinese-gold to-transparent mx-auto"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Intro Section */}
        <section className="text-center mb-12">
          <div className="bg-gradient-to-r from-dark-red/20 to-chinese-red/20 rounded-2xl p-8 border border-chinese-gold/30">
            <h2 className="text-2xl md:text-3xl font-bold text-chinese-gold mb-4">
              八字合婚，測算姻緣
            </h2>
            <p className="text-cream text-lg leading-relaxed max-w-3xl mx-auto mb-6">
              依據中華傳統命理學，通過男女雙方的生辰八字，分析兩人的性格、運勢配合度，
              為您的美滿姻緣提供專業的命理指導。
            </p>
            
            {/* 八字和五行說明 */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="bg-dark-charcoal/50 rounded-xl p-6 border border-chinese-gold/20">
                <h3 className="text-lg font-bold text-chinese-gold mb-3">📜 八字基礎知識</h3>
                <div className="text-left text-cream text-sm space-y-2">
                  <p><strong className="text-chinese-gold">年柱：</strong>出生年份的天干地支，代表祖上根基</p>
                  <p><strong className="text-chinese-gold">月柱：</strong>出生月份的天干地支，代表父母宮位</p>
                  <p><strong className="text-chinese-gold">日柱：</strong>出生日期的天干地支，代表本人命格</p>
                  <p><strong className="text-chinese-gold">時柱：</strong>出生時辰的天干地支，代表子女後代</p>
                </div>
              </div>
              
              <div className="bg-dark-charcoal/50 rounded-xl p-6 border border-chinese-gold/20">
                <h3 className="text-lg font-bold text-chinese-gold mb-3">🌟 五行配合原理</h3>
                <div className="text-left text-cream text-sm space-y-2">
                  <p><strong className="text-chinese-gold">相生：</strong>金生水、水生木、木生火、火生土、土生金</p>
                  <p><strong className="text-chinese-gold">相剋：</strong>金剋木、木剋土、土剋水、水剋火、火剋金</p>
                  <p><strong className="text-chinese-gold">配合度：</strong>雙方五行互補或相生為佳，相剋需化解</p>
                  <p><strong className="text-chinese-gold">判斷：</strong>綠色代表相生（強度平衡），紅色代表相剋（差異過大），黃色為中和</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        {!analysisResult && !isLoading && !error && (
          <MarriageAnalysisForm
            onSubmit={(formData: any) => {
              setIsLoading(true);
              setError(null);
              // Form will handle the API call and call handleAnalysisComplete
            }}
            onAnalysisComplete={handleAnalysisComplete}
            onError={handleError}
          />
        )}

        {isLoading && <LoadingSpinner />}

        {error && (
          <section className="mb-12">
            <div className="bg-gradient-to-r from-red-900/20 to-red-800/20 rounded-2xl p-8 border border-red-500/30 text-center">
              <div className="text-red-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-red-400 mb-2">分析過程發生錯誤</h3>
              <p className="text-red-300 mb-4">{error}</p>
              <button 
                onClick={handleNewAnalysis}
                data-testid="button-retry"
                className="bg-gradient-to-r from-chinese-gold to-warm-gold text-deep-brown font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
                重新嘗試
              </button>
            </div>
          </section>
        )}

        {analysisResult && (
          <AnalysisResults 
            result={analysisResult}
            onNewAnalysis={handleNewAnalysis}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-dark-charcoal to-deep-brown border-t border-chinese-gold/30 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="text-chinese-gold font-decorative text-2xl mb-4">阿民師看命理</div>
          <p className="text-cream">傳承中華命理智慧，為您的姻緣保駕護航</p>
          <div className="text-sm text-cream">
            <p>本網站僅供娛樂參考，請以實際情況為準</p>
            <p className="mt-2">© 2024 阿民師看命理. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
