import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Database, Code, TrendingUp, Factory, ShoppingCart, Heart, Briefcase } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import { generatedAssets } from '@/lib/generatedAssets';

export default function ServicesPage() {
  const services = [
    {
      icon: Sparkles,
      title: 'AI Services',
      description:
        'Transform your business with cutting-edge artificial intelligence solutions. From machine learning models to natural language processing, we help you leverage AI to automate processes, gain insights, and create intelligent applications.',
      features: [
        'Machine Learning & Deep Learning',
        'Natural Language Processing',
        'Computer Vision',
        'Predictive Analytics',
        'AI Strategy & Consulting',
      ],
      image: generatedAssets.serviceDetails.ai,
    },
    {
      icon: Database,
      title: 'Data Engineering',
      description:
        'Build robust, scalable data infrastructure that powers your analytics and decision-making. We design and implement data pipelines, warehouses, and lakes that handle massive volumes of data efficiently.',
      features: [
        'Data Pipeline Development',
        'Data Warehouse Design',
        'ETL/ELT Solutions',
        'Real-time Data Processing',
        'Cloud Data Architecture',
      ],
      image: generatedAssets.serviceDetails.dataEngineering,
    },
    {
      icon: Code,
      title: 'Development',
      description:
        'Custom software development tailored to your unique business needs. We build scalable, secure, and high-performance applications using modern technologies and best practices.',
      features: [
        'Web Application Development',
        'Mobile App Development',
        'API Development & Integration',
        'Cloud-Native Solutions',
        'DevOps & CI/CD',
      ],
      image: generatedAssets.serviceDetails.development,
    },
    {
      icon: TrendingUp,
      title: 'Business Analyst',
      description:
        'Data-driven insights and strategic guidance to optimize your business operations. Our analysts help you understand your data, identify opportunities, and make informed decisions.',
      features: [
        'Business Intelligence',
        'Data Visualization',
        'Requirements Analysis',
        'Process Optimization',
        'Strategic Planning',
      ],
      image: generatedAssets.serviceDetails.businessAnalyst,
    },
  ];

  const industries = [
    {
      icon: Factory,
      title: 'Manufacturing',
      description: 'Optimize production processes and supply chain management with AI and data analytics.',
    },
    {
      icon: ShoppingCart,
      title: 'Retail & E-commerce',
      description: 'Enhance customer experience and drive sales with personalized recommendations.',
    },
    {
      icon: Heart,
      title: 'Healthcare',
      description: 'Improve patient outcomes with predictive analytics and intelligent systems.',
    },
    {
      icon: Briefcase,
      title: 'Finance',
      description: 'Detect fraud, assess risk, and automate trading with advanced algorithms.',
    },
  ];

  const products = [
    {
      title: 'DataFlow Pro',
      description: 'Enterprise-grade data pipeline orchestration platform',
      features: ['Real-time processing', 'Auto-scaling', 'Built-in monitoring'],
    },
    {
      title: 'AI Insights Suite',
      description: 'Comprehensive AI-powered analytics dashboard',
      features: ['Predictive models', 'Custom visualizations', 'Automated reporting'],
    },
    {
      title: 'CloudBridge',
      description: 'Seamless multi-cloud integration solution',
      features: ['Unified API', 'Cost optimization', 'Security compliance'],
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive technology solutions designed to accelerate your digital transformation and
              drive business growth
            </p>
          </div>
        </ScrollReveal>

        <Tabs defaultValue="services" className="w-full">
          <ScrollReveal animation="slide-up">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="industries">Industries</TabsTrigger>
              <TabsTrigger value="products">Products</TabsTrigger>
            </TabsList>
          </ScrollReveal>

          <TabsContent value="services" className="space-y-12">
            {services.map((service, index) => (
              <ScrollReveal
                key={service.title}
                animation={index % 2 === 0 ? 'slide-right' : 'slide-left'}
              >
                <Card className="glass-card overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="relative h-64 lg:h-auto">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
                    </div>
                    <CardContent className="p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary">
                          <service.icon className="h-8 w-8" />
                        </div>
                        <CardTitle className="text-3xl">{service.title}</CardTitle>
                      </div>
                      <p className="text-muted-foreground mb-6 text-lg">{service.description}</p>
                      <div>
                        <h4 className="font-semibold mb-3 text-foreground">Key Features:</h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </TabsContent>

          <TabsContent value="industries">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {industries.map((industry, index) => (
                <ScrollReveal key={industry.title} animation="zoom" delay={index * 100}>
                  <Card className="glass-card group h-full">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="p-4 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <industry.icon className="h-8 w-8" />
                        </div>
                        <CardTitle className="text-2xl">{industry.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-lg">{industry.description}</p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="products">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <ScrollReveal key={product.title} animation="slide-up" delay={index * 100}>
                  <Card className="glass-card h-full">
                    <CardHeader>
                      <CardTitle className="text-2xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {product.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground">{product.description}</p>
                      <div>
                        <h4 className="font-semibold mb-2 text-sm text-foreground">Features:</h4>
                        <ul className="space-y-1">
                          {product.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm">
                              <div className="h-1 w-1 rounded-full bg-primary" />
                              <span className="text-muted-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
