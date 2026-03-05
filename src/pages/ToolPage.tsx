import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Loader2, Copy, Check, Sparkles, ArrowRight } from "lucide-react";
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
  buttonText = "Generate",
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
      
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-orange-100 dark:bg-orange-900/20 rounded-xl mb-4 text-orange-600 dark:text-orange-500">
            <Icon size={32} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
            {title}
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                    Topic / Keyword
                  </label>
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={placeholder}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                {contextPlaceholder && (
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      Additional Context (Optional)
                    </label>
                    <textarea
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      placeholder={contextPlaceholder}
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading || usageCount >= FREE_LIMIT}
                  className="w-full flex items-center justify-center py-3 px-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-500/20"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2" size={20} />
                      {buttonText}
                    </>
                  )}
                </button>
                
                <div className="text-center text-xs text-zinc-500">
                  {usageCount >= FREE_LIMIT ? (
                    <span className="text-red-500 font-medium">Free limit reached (5/5)</span>
                  ) : (
                    <span>Free uses remaining: {FREE_LIMIT - usageCount}</span>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm min-h-[400px] flex flex-col">
              <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-zinc-50/50 dark:bg-zinc-900/50 rounded-t-2xl">
                <h3 className="font-semibold text-zinc-900 dark:text-white">Result</h3>
                {result && (
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center text-sm text-zinc-500 hover:text-orange-600 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check size={16} className="mr-1" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy size={16} className="mr-1" /> Copy
                      </>
                    )}
                  </button>
                )}
              </div>
              
              <div className="flex-1 p-6">
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center text-zinc-400 space-y-4">
                    <Loader2 className="animate-spin text-orange-500" size={40} />
                    <p className="animate-pulse">AI is crafting your content...</p>
                  </div>
                ) : error ? (
                  <div className="h-full flex flex-col items-center justify-center text-red-500">
                    <p>{error}</p>
                  </div>
                ) : result ? (
                  <div className="prose dark:prose-invert max-w-none">
                    <ReactMarkdown>{result}</ReactMarkdown>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-zinc-400 text-center p-8">
                    <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-full mb-4">
                      <Sparkles size={32} className="text-zinc-300 dark:text-zinc-600" />
                    </div>
                    <p>Enter a topic and click generate to see magic happen.</p>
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
