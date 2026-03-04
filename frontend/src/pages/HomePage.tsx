import { Link } from '@tanstack/react-router';
import { ArrowRight, Sparkles, Database, Code, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import ScrollReveal from '@/components/ScrollReveal';
import { generatedAssets } from '@/lib/generatedAssets';

export default function HomePage() {
  const services = [
    {
      icon: Sparkles,
      title: 'AI Services',
      description: 'Harness the power of artificial intelligence to transform your business operations.',
      image: generatedAssets.serviceIcons.ai,
    },
    {
      icon: Database,
      title: 'Data Engineering',
      description: 'Build robust data pipelines and infrastructure for scalable analytics.',
      image: generatedAssets.serviceIcons.dataEngineering,
    },
    {
      icon: Code,
      title: 'Development',
      description: 'Custom software solutions tailored to your unique business needs.',
      image: generatedAssets.serviceIcons.development,
    },
    {
      icon: TrendingUp,
      title: 'Business Analyst',
      description: 'Data-driven insights to optimize your business strategy and growth.',
      image: generatedAssets.serviceIcons.businessAnalyst,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${generatedAssets.hero.techBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal animation="fade">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-block mb-6">
                <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium glow-border">
                  Welcome to the Future
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent leading-tight">
                Empowering Innovation Through Technology
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
                FayaStreams delivers cutting-edge solutions in AI, data engineering, and software
                development to transform your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/services">
                  <Button size="lg" className="group text-lg px-8 py-6">
                    Explore Services
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal animation="slide-up">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Our Services
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive technology solutions designed to accelerate your digital transformation
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <ScrollReveal
                key={service.title}
                animation="slide-up"
                delay={index * 100}
              >
                <Card className="glass-card group h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="mb-4 relative overflow-hidden rounded-lg">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    </div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <service.icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-semibold">{service.title}</h3>
                    </div>
                    <p className="text-muted-foreground flex-grow">{service.description}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal animation="fade" delay={400}>
            <div className="text-center mt-12">
              <Link to="/services">
                <Button size="lg" variant="outline" className="group">
                  View All Services
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-24 relative bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal animation="slide-right">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Why Choose FayaStreams?
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  We combine technical expertise with business acumen to deliver solutions that drive
                  real results. Our team of experts is dedicated to your success.
                </p>
                <ul className="space-y-4">
                  {[
                    'Cutting-edge technology stack',
                    'Experienced team of specialists',
                    'Proven track record of success',
                    'Agile and flexible approach',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-left">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: '500+', label: 'Projects Completed' },
                  { number: '98%', label: 'Client Satisfaction' },
                  { number: '50+', label: 'Team Members' },
                  { number: '15+', label: 'Years Experience' },
                ].map((stat, index) => (
                  <Card
                    key={index}
                    className="glass-card-subtle"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
