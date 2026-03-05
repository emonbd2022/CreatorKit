import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Loader2, Copy, Check, Sparkles, RefreshCw, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Helmet } from "react-helmet-async";
import ReactMarkdown from "react-markdown";

interface ToolPageProps {
  toolId: string;
  title: string;
  description: string;
  icon: React.ElementType;
  placeholder: string;
  buttonText?: string;
  contextPlaceholder?: string;
}

export function ToolPage({
  toolId,
  title,
  description,
  icon: Icon,
  placeholder,
  buttonText = "Generate Content",
  contextPlaceholder
}: ToolPageProps) {
  const [prompt, setPrompt] = useState("");
  const [context, setContext] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Simple usage limit logic
  const [usageCount, setUsageCount] = useState(() => {
    return parseInt(localStorage.getItem("usageCount") || "0");
  });
  const FREE_LIMIT = 5;

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    if (usageCount >= FREE_LIMIT) {
      setError("You have reached the free usage limit. Please upgrade to continue.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);

    // Scroll to result area on mobile
    if (window.innerWidth < 1024) {
      setTimeout(() => {
        document.getElementById("result-area")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolId, prompt, context }),
      });

      if (!response.ok) throw new Error("Failed to generate content");

      const data = await response.json();
      setResult(data.result);
      
      // Increment usage
      const newCount = usageCount + 1;
      setUsageCount(newCount);
      localStorage.setItem("usageCount", newCount.toString());

    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>{title} | CreatorAI Tools</title>
        <meta name="description" content={description} />
      </Helmet>
      
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center p-4 bg-orange-100 dark:bg-orange-900/20 rounded-2xl mb-6 text-orange-600 dark:text-orange-500 shadow-sm">
            <Icon size={40} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
            {title}
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-200/50 dark:shadow-black/50 sticky top-24">
              <form onSubmit={handleGenerate} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2 ml-1">
                    What is your video about?
                  </label>
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={placeholder}
                    className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                {contextPlaceholder && (
                  <div>
                    <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-2 ml-1">
                      Additional Context <span className="text-zinc-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      placeholder={contextPlaceholder}
                      rows={4}
                      className="w-full px-4 py-3.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading || usageCount >= FREE_LIMIT}
                  className="w-full flex items-center justify-center py-4 px-6 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-orange-500/25"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      Generating Magic...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2" size={20} />
                      {buttonText}
                    </>
                  )}
                </button>
                
                <div className="flex items-center justify-between text-xs text-zinc-500 px-1">
                  <span>{FREE_LIMIT - usageCount} generations left</span>
                  {usageCount >= FREE_LIMIT && (
                    <span className="text-orange-600 font-medium">Upgrade for unlimited</span>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-8" id="result-area">
            <div className={cn(
              "bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-200/50 dark:shadow-black/50 min-h-[600px] flex flex-col transition-all duration-500",
              isLoading ? "opacity-90" : "opacity-100"
            )}>
              <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50 rounded-t-3xl backdrop-blur-sm">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  <div className="h-2 w-2 rounded-full bg-yellow-500" />
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="ml-3 text-sm font-medium text-zinc-500">AI Output</span>
                </div>
                {result && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setResult(null);
                        setPrompt("");
                        setContext("");
                      }}
                      className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
                      title="Clear"
                    >
                      <RefreshCw size={18} />
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className={cn(
                        "flex items-center px-3 py-1.5 text-sm font-medium rounded-lg transition-all",
                        copied 
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                      )}
                    >
                      {copied ? (
                        <>
                          <Check size={16} className="mr-1.5" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={16} className="mr-1.5" /> Copy Result
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
              
              <div className="flex-1 p-8 overflow-y-auto max-h-[800px]">
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-6 py-20">
                    <div className="relative">
                      <div className="absolute inset-0 bg-orange-500 blur-xl opacity-20 animate-pulse rounded-full" />
                      <Loader2 className="animate-spin text-orange-500 relative z-10" size={48} />
                    </div>
                    <div className="text-center space-y-2">
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Generating your content...</h3>
                      <p className="text-zinc-500 max-w-xs mx-auto">
                        Our AI is analyzing top-performing content to create the best result for you.
                      </p>
                    </div>
                  </div>
                ) : error ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <div className="bg-red-100 dark:bg-red-900/20 p-4 rounded-full mb-4 text-red-600 dark:text-red-400">
                      <AlertCircle size={32} />
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">Generation Failed</h3>
                    <p className="text-zinc-500 max-w-sm mb-6">{error}</p>
                    <button 
                      onClick={() => setError(null)}
                      className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                    >
                      Try Again
                    </button>
                  </div>
                ) : result ? (
                  <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-p:text-zinc-600 dark:prose-p:text-zinc-300 prose-li:text-zinc-600 dark:prose-li:text-zinc-300 prose-strong:text-zinc-900 dark:prose-strong:text-white prose-ul:list-disc prose-ol:list-decimal">
                    <ReactMarkdown
                      components={{
                        h1: ({node, ...props}) => <h1 className="text-3xl font-bold mb-6 text-zinc-900 dark:text-white tracking-tight" {...props} />,
                        h2: ({node, ...props}) => <h2 className="text-2xl font-bold mt-8 mb-4 text-zinc-900 dark:text-white border-b border-zinc-100 dark:border-zinc-800 pb-2" {...props} />,
                        h3: ({node, ...props}) => <h3 className="text-xl font-semibold mt-6 mb-3 text-zinc-900 dark:text-white" {...props} />,
                        ul: ({node, ...props}) => <ul className="space-y-3 mb-6 list-none pl-0" {...props} />,
                        ol: ({node, ...props}) => <ol className="space-y-3 mb-6 list-decimal pl-5 marker:text-orange-500 marker:font-bold" {...props} />,
                        li: ({node, ...props}) => (
                          <li className="text-zinc-700 dark:text-zinc-300 leading-relaxed pl-2" {...props} />
                        ),
                        p: ({node, ...props}) => <p className="mb-4 leading-relaxed text-zinc-700 dark:text-zinc-300" {...props} />,
                        strong: ({node, ...props}) => <strong className="font-bold text-zinc-900 dark:text-white" {...props} />,
                        blockquote: ({node, ...props}) => (
                          <blockquote className="border-l-4 border-orange-500 pl-4 italic my-6 text-zinc-600 dark:text-zinc-400 bg-orange-50 dark:bg-orange-900/10 py-2 rounded-r-lg" {...props} />
                        ),
                      }}
                    >
                      {result}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-zinc-400 text-center p-8 space-y-6">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-400 rounded-full blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
                      <div className="bg-white dark:bg-zinc-800 p-6 rounded-full relative shadow-sm border border-zinc-100 dark:border-zinc-700">
                        <Sparkles size={40} className="text-zinc-300 dark:text-zinc-600 group-hover:text-orange-500 transition-colors" />
                      </div>
                    </div>
                    <div className="max-w-sm space-y-2">
                      <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">Ready to Create?</h3>
                      <p className="text-zinc-500">
                        Enter your topic on the left and watch as our AI generates professional content in seconds.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
