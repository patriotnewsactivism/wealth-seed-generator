import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, Mail, Calendar, ShoppingCart, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Templates = () => {
  const templates = [
    {
      id: 1,
      name: "Email Marketing Automation",
      description: "Automatically send personalized emails based on user actions",
      icon: Mail,
      category: "Marketing",
      uses: 1234
    },
    {
      id: 2,
      name: "Meeting Scheduler",
      description: "Sync calendars and automatically schedule meetings",
      icon: Calendar,
      category: "Productivity",
      uses: 892
    },
    {
      id: 3,
      name: "E-commerce Order Processing",
      description: "Process orders and update inventory automatically",
      icon: ShoppingCart,
      category: "E-commerce",
      uses: 2156
    },
    {
      id: 4,
      name: "Lead Generation Pipeline",
      description: "Capture leads and route them to your CRM automatically",
      icon: Users,
      category: "Sales",
      uses: 1567
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl">AutoMate</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/workflows">
              <Button variant="ghost">Workflows</Button>
            </Link>
            <Link to="/templates">
              <Button variant="ghost">Templates</Button>
            </Link>
            <Link to="/pricing">
              <Button variant="ghost">Pricing</Button>
            </Link>
            <Button className="gradient-primary">Get Started</Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Workflow Templates</h1>
          <p className="text-xl text-muted-foreground">Start with proven automation workflows</p>
        </div>

        {/* Templates Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {templates.map((template) => {
            const Icon = template.icon;
            return (
              <Card key={template.id} className="p-6 border-border/50 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-semibold">{template.name}</h3>
                      <Badge variant="secondary">{template.category}</Badge>
                    </div>
                    <p className="text-muted-foreground mb-4">{template.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {template.uses.toLocaleString()} uses
                      </span>
                      <Button className="gradient-primary">Use Template</Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Templates;
