import React from "react";
import { MOCK_CLAIMS } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { CheckCircle2, CircleDashed } from "lucide-react";

export default function Dashboard() {
  const chartData = [
    { name: "Tender/Hospital", value: 450 },
    { name: "Retail", value: 380 },
    { name: "Distribution Fee", value: 210 },
    { name: "SOH", value: 180 },
  ];

  const workflowSteps = [
    "Claims via Email",
    "File Extraction & Validation",
    "Parsing & Normalisation",
    "Master Data Mapping",
    "AI Categorisation",
    "Automated Reconciliation",
    "Stock & Returns Validation",
    "Exception Identification",
    "Workflow Approvals",
    "Reports & Audit Logs",
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {[
          { title: "Total Claims Received", value: "1,284" },
          { title: "Auto-Validated", value: "94.2%", highlight: true },
          { title: "Exceptions Flagged", value: "47", warning: true },
          { title: "Pending Approvals", value: "23" },
          { title: "SOH Claims in Queue", value: "18" },
          { title: "Estimated Rebate Value", value: "$4.82M", highlight: true },
        ].map((kpi, i) => (
          <Card 
            key={i} 
            className="hover:shadow-[0_0_20px_rgba(0,102,255,0.15)] transition-all duration-300 border-border bg-card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {kpi.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${kpi.highlight ? 'text-primary' : kpi.warning ? 'text-destructive' : 'text-foreground'}`}>
                {kpi.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Workflow Stepper */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-lg">Real-Time Processing Pipeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-center overflow-x-auto pb-4">
            {workflowSteps.map((step, i) => {
              const isCompleted = i < 5;
              const isActive = i === 5;
              return (
                <div key={i} className="flex flex-col items-center min-w-[120px] text-center gap-2">
                  <div className="relative flex items-center justify-center">
                    {isCompleted ? (
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    ) : isActive ? (
                      <div className="relative">
                        <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm z-10 relative shadow-[0_0_15px_rgba(0,102,255,0.5)]">
                          {i + 1}
                        </div>
                      </div>
                    ) : (
                      <CircleDashed className="w-8 h-8 text-muted-foreground" />
                    )}
                    {/* Connecting Line */}
                    {i < workflowSteps.length - 1 && (
                      <div className={`absolute top-1/2 left-8 w-[calc(100%-2rem)] h-[2px] -translate-y-1/2 ${isCompleted ? 'bg-green-500/50' : 'bg-border'}`} />
                    )}
                  </div>
                  <span className={`text-xs font-medium ${isActive ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Claims Table */}
        <Card className="col-span-2 border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Recent Ingested Claims</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="pb-3 font-medium">Claim ID</th>
                    <th className="pb-3 font-medium">Wholesaler</th>
                    <th className="pb-3 font-medium">Territory</th>
                    <th className="pb-3 font-medium">Type</th>
                    <th className="pb-3 font-medium text-right">Amount</th>
                    <th className="pb-3 font-medium text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {MOCK_CLAIMS.slice(0, 10).map((claim, i) => (
                    <tr key={i} className="hover:bg-secondary/50 transition-colors">
                      <td className="py-3 font-mono text-xs">{claim.id}</td>
                      <td className="py-3">{claim.wholesaler}</td>
                      <td className="py-3">{claim.territory}</td>
                      <td className="py-3">
                        <Badge variant="outline" className="bg-secondary">{claim.claimType}</Badge>
                      </td>
                      <td className="py-3 text-right font-medium">
                        ${claim.amount.toLocaleString()}
                      </td>
                      <td className="py-3 text-center">
                        <Badge 
                          variant="secondary"
                          className={
                            claim.status === 'Validated' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                            claim.status === 'Exception' ? 'bg-destructive/10 text-destructive border-destructive/20' :
                            claim.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                            'bg-primary/10 text-primary border-primary/20'
                          }
                        >
                          {claim.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Chart */}
        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle className="text-lg">Claims by Category</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: 'hsl(var(--secondary))'}}
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))' }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
