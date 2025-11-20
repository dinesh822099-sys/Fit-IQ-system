import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Ruler, Shirt, Sparkles, Heart } from 'lucide-react';

const features = [
  {
    icon: <Ruler className="h-8 w-8 text-primary" />,
    title: 'FitIQ Sizer',
    description: 'Get precise size recommendations using our advanced FitIQ technology.',
  },
  {
    icon: <Shirt className="h-8 w-8 text-primary" />,
    title: 'Virtual Try-On',
    description: 'See how digital fashion looks on you with our AR-powered virtual try-on.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Style AI',
    description: 'Receive personalized style recommendations tailored to your taste.',
  },
  {
    icon: <Heart className="h-8 w-8 text-primary" />,
    title: 'Digital Wardrobe',
    description: 'Curate and manage your collection of digital and desired fashion items.',
  },
];


export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight md:text-3xl font-headline">Welcome to StyleAIze</CardTitle>
          <CardDescription className="text-base">
            Your personal digital fashion stylist. Explore features below to get started.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <p>Navigate through the tabs to access our powerful tools. Whether you're finding the perfect fit, trying on the latest digital trends, or discovering new styles, StyleAIze is here to elevate your virtual fashion experience.</p>
        </CardContent>
      </Card>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col items-center p-6 text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-4">
              {feature.icon}
            </div>
            <CardHeader className="p-0 mb-2">
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
