import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from '@/components/ScrollReveal';
import { generatedAssets } from '@/lib/generatedAssets';

export default function InsightsPage() {
  const insights = [
    {
      title: 'The Future of AI in Enterprise Software',
      excerpt:
        'Exploring how artificial intelligence is reshaping enterprise applications and creating new opportunities for businesses to innovate and compete.',
      category: 'AI & Machine Learning',
      date: 'January 28, 2025',
      readTime: '8 min read',
      image: generatedAssets.serviceIcons.ai,
    },
    {
      title: 'Building Scalable Data Pipelines',
      excerpt:
        'Best practices for designing and implementing data pipelines that can handle massive volumes of data while maintaining performance and reliability.',
      category: 'Data Engineering',
      date: 'January 25, 2025',
      readTime: '6 min read',
      image: generatedAssets.serviceIcons.dataEngineering,
    },
    {
      title: 'Modern Development Practices for 2025',
      excerpt:
        'A comprehensive guide to the latest development methodologies, tools, and frameworks that are shaping the future of software engineering.',
      category: 'Development',
      date: 'January 22, 2025',
      readTime: '10 min read',
      image: generatedAssets.serviceIcons.development,
    },
    {
      title: 'Data-Driven Decision Making',
      excerpt:
        'How to leverage business intelligence and analytics to make informed decisions that drive growth and improve operational efficiency.',
      category: 'Business Intelligence',
      date: 'January 20, 2025',
      readTime: '7 min read',
      image: generatedAssets.serviceIcons.businessAnalyst,
    },
    {
      title: 'Cloud Migration Strategies',
      excerpt:
        'Essential considerations and best practices for successfully migrating your infrastructure and applications to the cloud.',
      category: 'Cloud Computing',
      date: 'January 18, 2025',
      readTime: '9 min read',
      image: generatedAssets.hero.techBackground,
    },
    {
      title: 'Cybersecurity in the Age of AI',
      excerpt:
        'Understanding the evolving threat landscape and how AI-powered security solutions are helping organizations protect their digital assets.',
      category: 'Security',
      date: 'January 15, 2025',
      readTime: '8 min read',
      image: generatedAssets.serviceIcons.ai,
    },
  ];

  const categories = ['All', 'AI & Machine Learning', 'Data Engineering', 'Development', 'Business Intelligence'];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Insights & Articles
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay informed with the latest trends, best practices, and thought leadership in technology
              and innovation
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="slide-up">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={category === 'All' ? 'default' : 'outline'}
                className="px-4 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {category}
              </Badge>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <ScrollReveal key={insight.title} animation="zoom" delay={index * 100}>
              <Card className="glass-card group h-full overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={insight.image}
                    alt={insight.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <Badge className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm">
                    {insight.category}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {insight.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{insight.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{insight.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{insight.readTime}</span>
                    </div>
                  </div>
                  <Button variant="ghost" className="group/btn w-full justify-between">
                    Read More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
