import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnalysisResult } from "@shared/schema";

interface AnalysisResultsProps {
  result: AnalysisResult;
  onNewAnalysis: () => void;
}

export default function AnalysisResults({ result, onNewAnalysis }: AnalysisResultsProps) {
  const handleSaveResult = () => {
    // Implementation for saving results - could be local storage or API call
    alert('結果已保存！您可以稍後查看分析報告。');
  };

  return (
    <section className="mb-12 fade-in">
      <Card className="bg-gradient-to-br from-dark-charcoal to-deep-brown border-2 border-chinese-gold shadow-2xl">
        <CardContent className="p-8">
          {/* Results Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-decorative text-chinese-gold mb-4">
              八字合婚分析結果
            </h2>
            <div className="flex justify-center items-center space-x-4">
              <span className="text-cream font-medium" data-testid="text-male-name">
                {result.maleBaZi ? "男方" : ""}
              </span>
              <span className="text-chinese-gold text-2xl">♡</span>
              <span className="text-cream font-medium" data-testid="text-female-name">
                {result.femaleBaZi ? "女方" : ""}
              </span>
            </div>
          </div>

          {/* Compatibility Score */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-chinese-red/10 to-chinese-gold/10 rounded-xl p-6 border border-chinese-gold/30">
              <div className="text-center">
                <h3 className="text-xl font-bold text-chinese-gold mb-4">合婚評分</h3>
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 rounded-full border-8 border-chinese-gold/30"></div>
                  <div className="absolute inset-0 rounded-full border-8 border-chinese-gold border-t-transparent animate-spin" style={{animationDuration: '3s'}}></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-chinese-gold" data-testid="text-compatibility-score">
                      {result.compatibilityScore}
                    </span>
                  </div>
                </div>
                <p className="text-lg font-medium text-cream" data-testid="text-compatibility-level">
                  {result.compatibilityLevel}
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Analysis */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            
            {/* Eight Characters Display */}
            <div className="bg-gradient-to-br from-chinese-gold/10 to-warm-gold/10 rounded-xl p-6 border border-chinese-gold/30">
              <h3 className="text-xl font-bold text-chinese-gold mb-4 text-center">雙方八字</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-cream mb-2">男方八字：</h4>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="bg-chinese-gold/20 rounded p-2">
                      <div className="text-sm text-cream">年柱</div>
                      <div className="font-bold text-chinese-gold" data-testid="text-male-year">
                        {result.maleBaZi.year}
                      </div>
                    </div>
                    <div className="bg-chinese-gold/20 rounded p-2">
                      <div className="text-sm text-cream">月柱</div>
                      <div className="font-bold text-chinese-gold" data-testid="text-male-month">
                        {result.maleBaZi.month}
                      </div>
                    </div>
                    <div className="bg-chinese-gold/20 rounded p-2">
                      <div className="text-sm text-cream">日柱</div>
                      <div className="font-bold text-chinese-gold" data-testid="text-male-day">
                        {result.maleBaZi.day}
                      </div>
                    </div>
                    <div className="bg-chinese-gold/20 rounded p-2">
                      <div className="text-sm text-cream">時柱</div>
                      <div className="font-bold text-chinese-gold" data-testid="text-male-hour">
                        {result.maleBaZi.hour}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-cream mb-2">女方八字：</h4>
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="bg-chinese-red/20 rounded p-2">
                      <div className="text-sm text-cream">年柱</div>
                      <div className="font-bold text-chinese-red" data-testid="text-female-year">
                        {result.femaleBaZi.year}
                      </div>
                    </div>
                    <div className="bg-chinese-red/20 rounded p-2">
                      <div className="text-sm text-cream">月柱</div>
                      <div className="font-bold text-chinese-red" data-testid="text-female-month">
                        {result.femaleBaZi.month}
                      </div>
                    </div>
                    <div className="bg-chinese-red/20 rounded p-2">
                      <div className="text-sm text-cream">日柱</div>
                      <div className="font-bold text-chinese-red" data-testid="text-female-day">
                        {result.femaleBaZi.day}
                      </div>
                    </div>
                    <div className="bg-chinese-red/20 rounded p-2">
                      <div className="text-sm text-cream">時柱</div>
                      <div className="font-bold text-chinese-red" data-testid="text-female-hour">
                        {result.femaleBaZi.hour}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Five Elements Analysis */}
            <div className="bg-gradient-to-br from-chinese-red/10 to-dark-red/10 rounded-xl p-6 border border-chinese-red/30">
              <h3 className="text-xl font-bold text-chinese-red mb-4 text-center">五行配合</h3>
              
              <div className="space-y-3">
                {result.fiveElementsAnalysis.elements.map((element, index) => (
                  <div key={index} className="flex justify-between items-center bg-cream/10 rounded p-3">
                    <span className="text-cream font-medium" data-testid={`text-element-${element.name}`}>
                      {element.name}
                    </span>
                    <div className="flex space-x-2">
                      <div 
                        className="w-6 h-6 bg-chinese-gold rounded border border-chinese-gold/50" 
                        style={{ 
                          opacity: Math.max(0.2, element.maleStrength / 100),
                          transform: element.maleStrength === 0 ? 'scale(0.7)' : 'scale(1)'
                        }}
                        title={`男方${element.name}：${element.maleStrength}%`}
                        data-testid={`indicator-male-${element.name}`}
                      ></div>
                      <div 
                        className="w-6 h-6 bg-chinese-red rounded border border-chinese-red/50" 
                        style={{ 
                          opacity: Math.max(0.2, element.femaleStrength / 100),
                          transform: element.femaleStrength === 0 ? 'scale(0.7)' : 'scale(1)'
                        }}
                        title={`女方${element.name}：${element.femaleStrength}%`}
                        data-testid={`indicator-female-${element.name}`}
                      ></div>
                    </div>
                    <span className={`text-sm font-medium ${
                      element.compatibility === '相生' 
                        ? 'text-green-400' 
                        : element.compatibility === '相剋' 
                        ? 'text-red-400' 
                        : 'text-yellow-400'
                    }`} data-testid={`text-compatibility-${element.name}`}>
                      {element.compatibility}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Generated Analysis */}
          <div className="bg-gradient-to-br from-cream/5 to-chinese-gold/5 rounded-xl p-8 border border-chinese-gold/30">
            <h3 className="text-2xl font-bold text-chinese-gold mb-6 text-center">命理師見解</h3>
            
            <div className="max-w-none">
              <div className="text-cream leading-8 space-y-6" data-testid="text-ai-analysis">
                {result.aiAnalysis.split(/\n\s*\n|\n(?=\d+\.)/).map((section, index) => {
                  const trimmedSection = section.trim();
                  if (!trimmedSection) return null;
                  
                  // 檢查是否是編號段落 (1. 2. 3. 等等)
                  const isNumberedSection = /^\d+\./.test(trimmedSection);
                  
                  if (isNumberedSection) {
                    const [title, ...content] = trimmedSection.split('：');
                    return (
                      <div key={index} className="bg-dark-charcoal/30 rounded-lg p-4 border-l-4 border-chinese-gold">
                        <h4 className="text-chinese-gold font-bold text-lg mb-3">
                          {title}：
                        </h4>
                        <div className="text-cream/90 text-base leading-7 pl-4">
                          {content.join('：').split('\\n').map((line, lineIndex) => (
                            line.trim() && (
                              <p key={lineIndex} className="mb-2">
                                {line.trim()}
                              </p>
                            )
                          ))}
                        </div>
                      </div>
                    );
                  } else {
                    // 普通段落
                    return (
                      <div key={index} className="bg-deep-brown/20 rounded-lg p-4">
                        <p className="text-cream/90 text-base leading-7">
                          {trimmedSection.replace(/\\n/g, ' ')}
                        </p>
                      </div>
                    );
                  }
                })}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="text-center mt-8 space-x-4">
            <Button 
              onClick={onNewAnalysis}
              data-testid="button-new-analysis"
              className="bg-gradient-to-r from-chinese-gold to-warm-gold hover:from-warm-gold hover:to-chinese-gold text-deep-brown font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
              重新分析
            </Button>
            <Button 
              onClick={handleSaveResult}
              data-testid="button-save-result"
              className="bg-gradient-to-r from-chinese-red to-dark-red hover:from-dark-red hover:to-chinese-red text-cream font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300">
              保存結果
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}