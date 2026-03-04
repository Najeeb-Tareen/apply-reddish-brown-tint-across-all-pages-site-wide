import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ScrollReveal from '@/components/ScrollReveal';
import { generatedAssets } from '@/lib/generatedAssets';

export default function TeamPage() {
  const team = [
    {
      name: 'Najeeb Tareen',
      role: 'Chief Executive Officer',
      image: generatedAssets.team.najeebTareen,
      bio: 'Visionary leader with over 15 years of experience in technology and business strategy. Najeeb drives FayaStreams\' mission to deliver innovative solutions that transform businesses.',
      linkedin: '#',
      email: 'najeeb@fayastreams.com',
    },
    {
      name: 'Muhammad Abrar ul Hassan',
      role: 'Chief Technology Officer',
      image: generatedAssets.team.muhammadAbrar,
      bio: 'Technical architect and innovation expert with deep expertise in AI, cloud computing, and software engineering. Abrar leads our technical vision and ensures excellence in delivery.',
      linkedin: '#',
      email: 'abrar@fayastreams.com',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Meet Our Leadership
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our experienced leadership team is dedicated to driving innovation and delivering exceptional
              results for our clients
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <ScrollReveal
              key={member.name}
              animation={index === 0 ? 'slide-right' : 'slide-left'}
              delay={index * 200}
            >
              <Card className="glass-card group overflow-hidden">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-primary font-medium">{member.role}</p>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
                  <div className="flex gap-3 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 group/btn"
                      onClick={() => window.open(member.linkedin, '_blank')}
                    >
                      <Linkedin className="h-4 w-4 mr-2 transition-transform group-hover/btn:scale-110" />
                      LinkedIn
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 group/btn"
                      onClick={() => (window.location.href = `mailto:${member.email}`)}
                    >
                      <Mail className="h-4 w-4 mr-2 transition-transform group-hover/btn:scale-110" />
                      Email
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal animation="fade" delay={400}>
          <div className="mt-24 text-center">
            <Card className="glass-card-subtle max-w-3xl mx-auto">
              <CardContent className="p-12">
                <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
                <p className="text-muted-foreground mb-6 text-lg">
                  We're always looking for talented individuals who are passionate about technology and
                  innovation. If you're ready to make an impact, we'd love to hear from you.
                </p>
                <Button size="lg" className="text-lg px-8">
                  View Open Positions
                </Button>
              </CardContent>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
