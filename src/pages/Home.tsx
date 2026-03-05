import { 
  Youtube, 
  Anchor, 
  Image, 
  Hash, 
  FileText, 
  Lightbulb, 
  BarChart2, 
  MessageSquare, 
  Library, 
  AlignLeft,
  CheckCircle2,
  Zap,
  Shield
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { ToolCard } from "@/components/ToolCard";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export const tools = [
  {
    id: "youtube-title-generator",
    title: "YouTube Title Generator",
    description: "Generate viral, high-CTR titles for your YouTube videos in seconds.",
    icon: Youtube,
    href: "/tools/youtube-title-generator",
    placeholder: "e.g. How to bake a cake",
    contextPlaceholder: "Target audience, tone (e.g. funny, serious)",
  },
  {
    id: "hook-generator",
    title: "Viral Hook Generator",
    description: "Create scroll-stopping hooks for TikTok, Reels, and Shorts.",
    icon: Anchor,
    href: "/tools/hook-generator",
    placeholder: "e.g. Digital Marketing Tips",
    contextPlaceholder: "Video style (e.g. talking head, vlog)",
  },
  {
    id: "thumbnail-prompt",
    title: "Thumbnail Prompt AI",
    description: "Get detailed prompts for Midjourney or DALL-E to make click-worthy thumbnails.",
    icon: Image,
    href: "/tools/thumbnail-prompt",
    placeholder: "e.g. A programmer coding at night",
    contextPlaceholder: "Mood, colors, specific elements",
  },
  {
    id: "hashtag-generator",
    title: "Hashtag Generator",
    description: "Find the perfect mix of broad and niche hashtags to boost reach.",
    icon: Hash,
    href: "/tools/hashtag-generator",
    placeholder: "e.g. Fitness motivation",
    contextPlaceholder: "Platform (Instagram, TikTok, YouTube)",
  },
  {
    id: "script-generator",
    title: "Short Script Writer",
    description: "Generate engaging 60-second scripts for your short-form content.",
    icon: FileText,
    href: "/tools/script-generator",
    placeholder: "e.g. 3 tips for better sleep",
    contextPlaceholder: "Key points to include",
  },
  {
    id: "video-ideas",
    title: "Video Idea Generator",
    description: "Never run out of content ideas. Get 10 fresh concepts for your niche.",
    icon: Lightbulb,
    href: "/tools/video-ideas",
    placeholder: "e.g. Tech Reviews",
    contextPlaceholder: "Target audience level (beginner, pro)",
  },
  {
    id: "title-analyzer",
    title: "Title Analyzer",
    description: "Analyze your YouTube title and get a predicted CTR score and improvements.",
    icon: BarChart2,
    href: "/tools/title-analyzer",
    placeholder: "e.g. I ate only pizza for 30 days",
    contextPlaceholder: "Niche context",
  },
  {
    id: "caption-generator",
    title: "Caption Generator",
    description: "Write engaging captions that drive comments and shares.",
    icon: MessageSquare,
    href: "/tools/caption-generator",
    placeholder: "e.g. My morning routine",
    contextPlaceholder: "Call to action (e.g. 'Link in bio')",
  },
  {
    id: "hook-library",
    title: "Viral Hook Library",
    description: "Access a library of proven viral hook templates generated for your niche.",
    icon: Library,
    href: "/tools/hook-library",
    placeholder: "e.g. Finance / Money",
    contextPlaceholder: "Specific angle",
  },
  {
    id: "description-generator",
    title: "Description Optimizer",
    description: "Generate SEO-optimized YouTube descriptions with timestamps and links.",
    icon: AlignLeft,
    href: "/tools/description-generator",
    placeholder: "e.g. iPhone 15 Pro Review",
    contextPlaceholder: "Key specs or links to include",
  },
];

export function Home() {
  return (
    <Layout>
      <Helmet>
        <title>CreatorAI Tools - AI Tools for Content Creators</title>
        <meta name="description" content="Supercharge your content creation with our suite of 10 AI-powered tools for YouTubers and short-form creators." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 lg:pt-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-orange-400/20 rounded-full blur-3xl mix-blend-multiply animate-blob" />
          <div className="absolute top-40 right-1/4 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-medium mb-6">
            <Zap size={16} className="mr-2" />
            v1.0 Now Live
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white mb-8">
            Create Viral Content <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">
              10x Faster with AI
            </span>
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10">
            The all-in-one toolkit for YouTubers, TikTokers, and content creators. 
            Generate titles, hooks, scripts, and more in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#tools" 
              className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-black font-semibold rounded-xl hover:scale-105 transition-transform"
            >
              Explore Tools
            </a>
            <a 
              href="#pricing" 
              className="px-8 py-4 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 font-semibold rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            >
              View Pricing
            </a>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section id="tools" className="py-24 bg-zinc-50/50 dark:bg-zinc-900/50 border-y border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
              Everything You Need to Go Viral
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Select a tool below to start generating content.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool) => (
              <ToolCard key={tool.id} {...tool} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-6">
                Why CreatorAI Tools?
              </h2>
              <div className="space-y-6 text-lg text-zinc-600 dark:text-zinc-400">
                <p>
                  Content creation is a marathon, not a sprint. But coming up with ideas, writing scripts, and optimizing metadata can burn you out fast.
                </p>
                <p>
                  We built <span className="text-orange-600 dark:text-orange-500 font-semibold">CreatorAI Tools</span> to be your 24/7 creative partner. Whether you're a YouTuber, TikToker, or brand, our tools help you:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle2 size={20} className="text-orange-500 mr-3" />
                    Break through writer's block instantly
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 size={20} className="text-orange-500 mr-3" />
                    Optimize for algorithms (CTR & Retention)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 size={20} className="text-orange-500 mr-3" />
                    Save 10+ hours per week on pre-production
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
              <div className="relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-3xl shadow-xl">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="h-12 w-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-500">
                    <Shield size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-zinc-900 dark:text-white">Enterprise Grade AI</h3>
                    <p className="text-sm text-zinc-500">Powered by Google Gemini</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full w-3/4" />
                  <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full w-full" />
                  <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full w-5/6" />
                  <div className="h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full w-2/3" />
                </div>
                <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                  <p className="text-sm text-zinc-500 italic">
                    "This tool saved my channel. I went from 1k to 10k subs in 3 months just by optimizing my titles and hooks."
                  </p>
                  <div className="mt-2 text-sm font-semibold text-zinc-900 dark:text-white">
                    — Alex K., Tech Creator
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Start for free, upgrade for unlimited power.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 relative">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Starter</h3>
              <div className="text-4xl font-bold text-zinc-900 dark:text-white mb-6">
                $0 <span className="text-base font-normal text-zinc-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-zinc-600 dark:text-zinc-400">
                  <CheckCircle2 size={20} className="text-green-500 mr-3" />
                  5 Free Generations / Day
                </li>
                <li className="flex items-center text-zinc-600 dark:text-zinc-400">
                  <CheckCircle2 size={20} className="text-green-500 mr-3" />
                  Access to All Tools
                </li>
                <li className="flex items-center text-zinc-600 dark:text-zinc-400">
                  <CheckCircle2 size={20} className="text-green-500 mr-3" />
                  Standard Support
                </li>
              </ul>
              <button className="w-full py-3 px-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-semibold rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                Current Plan
              </button>
            </div>

            {/* Pro Plan */}
            <div className="bg-zinc-900 dark:bg-white p-8 rounded-2xl border border-orange-500 relative transform md:-translate-y-4 shadow-xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </div>
              <h3 className="text-xl font-bold text-white dark:text-zinc-900 mb-2">Pro Creator</h3>
              <div className="text-4xl font-bold text-white dark:text-zinc-900 mb-6">
                $19 <span className="text-base font-normal text-zinc-400 dark:text-zinc-600">/mo</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-zinc-300 dark:text-zinc-600">
                  <CheckCircle2 size={20} className="text-orange-500 mr-3" />
                  Unlimited Generations
                </li>
                <li className="flex items-center text-zinc-300 dark:text-zinc-600">
                  <CheckCircle2 size={20} className="text-orange-500 mr-3" />
                  Faster Generation Speed
                </li>
                <li className="flex items-center text-zinc-300 dark:text-zinc-600">
                  <CheckCircle2 size={20} className="text-orange-500 mr-3" />
                  Priority Support
                </li>
                <li className="flex items-center text-zinc-300 dark:text-zinc-600">
                  <CheckCircle2 size={20} className="text-orange-500 mr-3" />
                  Save History
                </li>
              </ul>
              <button className="w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors">
                Get Started
              </button>
            </div>

            {/* Agency Plan */}
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 relative">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Agency</h3>
              <div className="text-4xl font-bold text-zinc-900 dark:text-white mb-6">
                $49 <span className="text-base font-normal text-zinc-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-zinc-600 dark:text-zinc-400">
                  <CheckCircle2 size={20} className="text-green-500 mr-3" />
                  Everything in Pro
                </li>
                <li className="flex items-center text-zinc-600 dark:text-zinc-400">
                  <CheckCircle2 size={20} className="text-green-500 mr-3" />
                  Team Seats (up to 5)
                </li>
                <li className="flex items-center text-zinc-600 dark:text-zinc-400">
                  <CheckCircle2 size={20} className="text-green-500 mr-3" />
                  API Access
                </li>
              </ul>
              <button className="w-full py-3 px-4 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-semibold rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
