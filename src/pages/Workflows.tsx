import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Play, Pause, Settings, Trash2, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Workflows = () => {
  const workflows = [
    {
      id: 1,
      name: "Email to Slack Notification",
      status: "active",
      triggers: 142,
      lastRun: "2 minutes ago"
    },
    {
      id: 2,
      name: "Lead Generation Pipeline",
      status: "active",
      triggers: 89,
      lastRun: "1 hour ago"
    },
    {
      id: 3,
      name: "Social Media Cross-Posting",
      status: "paused",
      triggers: 234,
      lastRun: "3 hours ago"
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Your Workflows</h1>
            <p className="text-muted-foreground">Manage and monitor your automation workflows</p>
          </div>
          <Button className="gradient-primary">
            <Plus className="w-5 h-5 mr-2" />
            Create Workflow
          </Button>
        </div>

        {/* Workflows Grid */}
        <div className="grid gap-6">
          {workflows.map((workflow) => (
            <Card key={workflow.id} className="p-6 border-border/50 hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${
                    workflow.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                  }`} />
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{workflow.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {workflow.triggers} triggers • Last run: {workflow.lastRun}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon">
                    {workflow.status === 'active' ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </Button>
                  <Button variant="outline" size="icon">
                    <Settings className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Workflows;
