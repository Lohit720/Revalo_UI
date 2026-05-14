import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Activity, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { MOCK_CLAIMS, SKUS } from "@/data/mockData";

export default function Reporting() {
  const [activeTab, setActiveTab] = useState("recon");

  const auditLog = Array.from({ length: 15 }).map((_, i) => ({
    timestamp: `2025-05-12 14:${(i + 10).toString().padStart(2, '0')}:00`,
    user: i % 4 === 0 ? "System Auto" : "Sarah Mitchell",
    role: i % 4 === 0 ? "Service" : "Finance Admin",
    action: i % 3 === 0 ? "Approved" : i % 2 === 0 ? "Updated" : "Created",
    module: i % 3 === 0 ? "Workflow" : i % 2 === 0 ? "Master Data" : "Claims",
    before: i % 2 === 0 ? "Pending" : "-",
    after: i % 3 === 0 ? "Approved" : "Active"
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full overflow-x-auto">
          <TabsList className="bg-secondary/50">
            <TabsTrigger value="recon">Reconciliation</TabsTrigger>
            <TabsTrigger value="variance">Variance</TabsTrigger>
            <TabsTrigger value="exception">Exceptions</TabsTrigger>
            <TabsTrigger value="stock">Stock Recon</TabsTrigger>
            <TabsTrigger value="pbs">PBS Disclosure</TabsTrigger>
            <TabsTrigger value="audit">Audit Log</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="flex gap-3 ml-4 shrink-0">
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px] bg-card">
              <SelectValue placeholder="Territory" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Territories</SelectItem>
              <SelectItem value="nsw">NSW</SelectItem>
              <SelectItem value="vic">VIC</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2 bg-card">
            <Download className="w-4 h-4" /> Export CSV
          </Button>
        </div>
      </div>

      <Card className="bg-card border-border min-h-[400px]">
        <CardContent className="p-0">
          {activeTab === "audit" ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border bg-secondary/30">
                    <th className="p-4 font-medium text-muted-foreground flex items-center gap-2">
                      Timestamp <Badge className="bg-green-500/20 text-green-500 border-none text-[10px] h-5">Immutable</Badge>
                    </th>
                    <th className="p-4 font-medium text-muted-foreground">User</th>
                    <th className="p-4 font-medium text-muted-foreground">Role</th>
                    <th className="p-4 font-medium text-muted-foreground">Action</th>
                    <th className="p-4 font-medium text-muted-foreground">Module</th>
                    <th className="p-4 font-medium text-muted-foreground">Before</th>
                    <th className="p-4 font-medium text-muted-foreground">After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {auditLog.map((log, i) => (
                    <tr key={i} className="hover:bg-secondary/20">
                      <td className="p-4 font-mono text-xs">{log.timestamp}</td>
                      <td className="p-4">{log.user}</td>
                      <td className="p-4"><Badge variant="outline">{log.role}</Badge></td>
                      <td className="p-4 text-primary font-medium">{log.action}</td>
                      <td className="p-4">{log.module}</td>
                      <td className="p-4 font-mono text-xs text-muted-foreground">{log.before}</td>
                      <td className="p-4 font-mono text-xs">{log.after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : activeTab === "pbs" ? (
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-center p-4 bg-secondary/30 border border-border rounded-lg">
                <div>
                  <h3 className="font-semibold mb-1">Government PBS Disclosure</h3>
                  <p className="text-sm text-muted-foreground">Mandatory reporting of net sales post-rebates for PBS listed items.</p>
                </div>
                <div title="Pending Finance Director approval">
                  <Button disabled>Submit to Government Portal</Button>
                </div>
              </div>
              <table className="w-full text-sm text-left border border-border rounded-lg overflow-hidden">
                <thead className="bg-secondary/50">
                  <tr>
                    <th className="p-3 font-medium">SKU</th>
                    <th className="p-3 font-medium text-right">Pack Qty</th>
                    <th className="p-3 font-medium text-right">Gross Sales</th>
                    <th className="p-3 font-medium text-right">Total Rebates</th>
                    <th className="p-3 font-medium text-right text-primary">Net Sales</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {SKUS.map((sku, i) => {
                    const gross = Math.floor(Math.random() * 500000) + 100000;
                    const rebates = Math.floor(gross * 0.15);
                    return (
                      <tr key={i}>
                        <td className="p-3 font-mono">{sku.id}</td>
                        <td className="p-3 text-right">1,250</td>
                        <td className="p-3 text-right">${gross.toLocaleString()}</td>
                        <td className="p-3 text-right text-destructive">-${rebates.toLocaleString()}</td>
                        <td className="p-3 text-right font-bold text-primary">${(gross - rebates).toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex items-center justify-center h-[400px] text-muted-foreground">
              Select a report tab to view data
            </div>
          )}
        </CardContent>
      </Card>

      <div>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" /> Operational Health
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Ingestion Engine</div>
                <div className="font-semibold text-green-500">100% Uptime</div>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500/50" />
            </CardContent>
          </Card>
          <Card className="bg-card border-border border-amber-500/30">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Master Data Sync</div>
                <div className="font-semibold text-amber-500">Degraded</div>
              </div>
              <AlertTriangle className="w-8 h-8 text-amber-500/50" />
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">AI Categorisation</div>
                <div className="font-semibold text-green-500">Healthy</div>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500/50" />
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Automated Recon</div>
                <div className="font-semibold text-green-500">Healthy</div>
              </div>
              <CheckCircle2 className="w-8 h-8 text-green-500/50" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
