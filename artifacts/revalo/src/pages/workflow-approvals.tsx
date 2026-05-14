import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { AlertCircle, Clock, CheckCircle2, MessageSquare, History, Check, X, ArrowUpRight } from "lucide-react";
import { WHOLESALERS, CATEGORIES } from "@/data/mockData";

export default function WorkflowApprovals() {
  const columns = [
    {
      id: "review",
      title: "Pending Review",
      cards: Array.from({ length: 4 }).map((_, i) => ({
        id: `BAT-80${i}`,
        wholesaler: WHOLESALERS[i],
        amount: Math.floor(Math.random() * 50000) + 10000,
        type: CATEGORIES[i % CATEGORIES.length],
        approver: "John Doe",
        sla: i === 0 ? "red" : "green"
      }))
    },
    {
      id: "approval",
      title: "In Approval",
      cards: Array.from({ length: 3 }).map((_, i) => ({
        id: `BAT-79${i}`,
        wholesaler: WHOLESALERS[i+2],
        amount: Math.floor(Math.random() * 100000) + 20000,
        type: CATEGORIES[(i+1) % CATEGORIES.length],
        approver: "Sarah Mitchell",
        sla: i === 1 ? "amber" : "green"
      }))
    },
    {
      id: "escalated",
      title: "Escalated",
      cards: Array.from({ length: 2 }).map((_, i) => ({
        id: `BAT-75${i}`,
        wholesaler: WHOLESALERS[i+4],
        amount: Math.floor(Math.random() * 300000) + 260000,
        type: "SOH",
        approver: "Finance Director",
        sla: "amber",
        note: "Escalated due to amount exceeding $250,000 threshold"
      }))
    },
    {
      id: "approved",
      title: "Approved",
      cards: Array.from({ length: 5 }).map((_, i) => ({
        id: `BAT-72${i}`,
        wholesaler: WHOLESALERS[i % WHOLESALERS.length],
        amount: Math.floor(Math.random() * 80000) + 5000,
        type: CATEGORIES[i % CATEGORIES.length],
        approver: "System Auto",
        sla: "completed"
      }))
    }
  ];

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 flex items-center justify-between text-destructive">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5" />
          <span className="text-sm font-medium">SLA Breach Warning: 1 batch has exceeded the 48-hour review window.</span>
        </div>
        <Button variant="outline" size="sm" className="h-7 border-destructive/50 text-destructive hover:bg-destructive hover:text-white">View Batch</Button>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
        {columns.map(col => (
          <div key={col.id} className="min-w-[320px] flex-1 flex flex-col bg-secondary/30 rounded-xl border border-border overflow-hidden">
            <div className="p-3 border-b border-border bg-secondary/50 flex justify-between items-center">
              <h3 className="font-semibold text-sm">{col.title}</h3>
              <Badge variant="secondary" className="bg-background">{col.cards.length}</Badge>
            </div>
            <div className="p-3 space-y-3 overflow-y-auto flex-1">
              {col.cards.map(card => (
                <Sheet key={card.id}>
                  <SheetTrigger asChild>
                    <Card className="bg-card border-border cursor-pointer hover:border-primary/50 transition-colors shadow-sm">
                      <CardContent className="p-4 space-y-3">
                        <div className="flex justify-between items-start">
                          <Badge variant="outline" className="font-mono text-[10px] bg-secondary/50">{card.id}</Badge>
                          {card.sla === 'red' && <Badge variant="destructive" className="text-[10px] h-5"><Clock className="w-3 h-3 mr-1" /> &lt;2h</Badge>}
                          {card.sla === 'amber' && <Badge className="bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 text-[10px] h-5 border-none"><Clock className="w-3 h-3 mr-1" /> &lt;24h</Badge>}
                          {card.sla === 'green' && <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/30 text-[10px] h-5 border-none"><Clock className="w-3 h-3 mr-1" /> &gt;24h</Badge>}
                          {card.sla === 'completed' && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                        </div>
                        
                        <div>
                          <div className="font-medium text-sm text-foreground">{card.wholesaler}</div>
                          <div className="text-xl font-bold text-primary mt-1">${card.amount.toLocaleString()}</div>
                        </div>

                        {card.note && (
                          <div className="text-xs p-2 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20">
                            {card.note}
                          </div>
                        )}

                        <div className="flex justify-between items-center pt-3 border-t border-border/50">
                          <Badge variant="secondary" className="text-[10px]">{card.type}</Badge>
                          <div className="flex items-center gap-1.5">
                            <Avatar className="w-5 h-5">
                              <AvatarFallback className="text-[9px] bg-primary/20 text-primary">{card.approver.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <span className="text-[10px] text-muted-foreground">{card.approver}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </SheetTrigger>
                  <SheetContent className="w-[400px] sm:w-[540px] flex flex-col">
                    <SheetHeader className="pb-4 border-b border-border">
                      <SheetTitle className="flex items-center justify-between">
                        Batch Details
                        <Badge variant="outline" className="font-mono">{card.id}</Badge>
                      </SheetTitle>
                    </SheetHeader>
                    
                    <div className="flex-1 overflow-y-auto py-6 space-y-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Wholesaler</div>
                          <div className="font-medium">{card.wholesaler}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Total Amount</div>
                          <div className="font-bold text-lg text-primary">${card.amount.toLocaleString()}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Claim Type</div>
                          <Badge variant="secondary">{card.type}</Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Line Items</div>
                          <div className="font-medium">142 lines</div>
                        </div>
                      </div>

                      <div className="p-4 bg-secondary/50 rounded-lg border border-border">
                        <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                          <History className="w-4 h-4 text-primary" /> Routing Logic
                        </h4>
                        <div className="text-sm text-muted-foreground">
                          Claim Type: <span className="text-foreground">{card.type}</span> | Amount: <span className="text-foreground">${card.amount.toLocaleString()}</span>
                          <div className="mt-2 text-amber-500 flex items-center gap-1 font-medium">
                            <ArrowUpRight className="w-4 h-4" /> Routed to {card.approver} (Threshold &gt; $250k)
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold mb-4">Approval Timeline</h4>
                        <div className="space-y-4">
                          <div className="flex gap-3">
                            <Avatar className="w-8 h-8"><AvatarFallback className="bg-primary/20 text-primary border border-primary/30">SA</AvatarFallback></Avatar>
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <span className="text-sm font-medium">System Auto-Validation</span>
                                <span className="text-xs text-muted-foreground">Yesterday 14:30</span>
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">Processed 142 lines. 3 variances flagged for review.</p>
                            </div>
                          </div>
                          <div className="w-px h-6 bg-border ml-4 -mt-2 -mb-2" />
                          <div className="flex gap-3">
                            <Avatar className="w-8 h-8"><AvatarFallback className="bg-secondary text-foreground border border-border">JD</AvatarFallback></Avatar>
                            <div className="flex-1">
                              <div className="flex justify-between">
                                <span className="text-sm font-medium">John Doe (Reviewer)</span>
                                <span className="text-xs text-muted-foreground">Today 09:15</span>
                              </div>
                              <p className="text-sm text-muted-foreground mt-1">Variances verified against contract terms. Escalate to Director.</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                          <MessageSquare className="w-4 h-4" /> Comments
                        </h4>
                        <div className="bg-background border border-border rounded-lg p-3 text-sm text-muted-foreground italic text-center">
                          No comments yet.
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border grid grid-cols-2 gap-3">
                      <Button className="w-full bg-green-600 hover:bg-green-700 text-white gap-2">
                        <Check className="w-4 h-4" /> Approve
                      </Button>
                      <Button variant="destructive" className="w-full gap-2">
                        <X className="w-4 h-4" /> Reject
                      </Button>
                      <Button variant="outline" className="w-full gap-2 col-span-2">
                        <ArrowUpRight className="w-4 h-4" /> Escalate Further
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
