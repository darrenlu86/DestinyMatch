export default function LoadingSpinner() {
  const loadingMessages = [
    '正在計算生辰八字...',
    '分析五行配合...',
    '查詢命理典籍...',
    '生成專業見解...',
    '完成合婚分析...'
  ];

  return (
    <section className="mb-12">
      <div className="bg-gradient-to-r from-dark-red/20 to-chinese-red/20 rounded-2xl p-12 border border-chinese-gold/30 text-center">
        <div className="loading-spinner mx-auto mb-6"></div>
        <h3 className="text-2xl font-bold text-chinese-gold mb-4">正在進行八字分析...</h3>
        <p className="text-cream text-lg">
          <span data-testid="text-loading-message">計算生辰八字中...</span>
        </p>
        <div className="mt-6 flex justify-center space-x-2">
          <div className="w-2 h-2 bg-chinese-gold rounded-full animate-ping"></div>
          <div className="w-2 h-2 bg-chinese-gold rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
          <div className="w-2 h-2 bg-chinese-gold rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>
    </section>
  );
}