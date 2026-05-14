import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Search, Plus, History, Check, X, Edit2 } from "lucide-react";
import { SKUS } from "@/data/mockData";

export default function MasterData() {
  const [activeTab, setActiveTab] = useState("tender");

  const pricingData = SKUS.map(sku => ({
    ...sku,
    listPrice: (Math.random() * 100 + 10).toFixed(2),
    contractPrice: (Math.random() * 50 + 5).toFixed(2),
    effectiveDate: "2024-01-01",
    status: "Active"
  }));

  const pendingRequests = [
    { id: "REQ-01", type: "Price Change", sku: "SKU-AML-500", requestedBy: "John Doe", oldVal: "$12.50", newVal: "$11.00" },
    { id: "REQ-02", type: "New Mapping", sku: "SKU-RVX-10", requestedBy: "Jane Smith", oldVal: "-", newVal: "MAPPED-RVX" },
    { id: "REQ-03", type: "Fee Rule", sku: "ALL", requestedBy: "Mike Johnson", oldVal: "2.5%", newVal: "2.75%" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div className="max-w-2xl text-muted-foreground text-sm">
          Single source of truth replacing offline Excel-based pricing masters.
        </div>
        <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-primary/30">Finance Admin</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <Tabs defaultValue="tender" onValueChange={setActiveTab}>
            <div className="flex items-center justify-between">
              <TabsList className="bg-secondary/50">
                <TabsTrigger value="tender">Contract/Tender Pricing</TabsTrigger>
                <TabsTrigger value="retail">Retail Pricing</TabsTrigger>
                <TabsTrigger value="sku">SKU Mappings</TabsTrigger>
                <TabsTrigger value="hospital">Customer Mappings</TabsTrigger>
                <TabsTrigger value="fee">Distribution Fee Rules</TabsTrigger>
              </TabsList>
              
              <div className="flex gap-2">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="gap-2">
                      <History className="w-4 h-4" /> Audit Log
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-[400px] sm:w-[540px]">
                    <SheetHeader>
                      <SheetTitle>Audit Log</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6 space-y-4">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className="text-sm border-b border-border pb-4">
                          <div className="flex justify-between text-muted-foreground mb-1">
                            <span>John Doe (Admin)</span>
                            <span>Today 10:45 AM</span>
                          </div>
                          <div>Changed <span className="font-mono text-primary">SKU-AML-500</span> price</div>
                          <div className="flex items-center gap-2 mt-2 font-mono text-xs">
                            <span className="line-through text-destructive">$12.50</span>
                            <span>→</span>
                            <span className="text-green-500">$11.00</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </SheetContent>
                </Sheet>
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" className="gap-2">
                      <Plus className="w-4 h-4" /> Add Record
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add Master Data Record</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">SKU / Product</label>
                        <Input placeholder="Enter SKU..." />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Price / Value</label>
                        <Input placeholder="Enter value..." type="number" />
                      </div>
                      <Button className="w-full">Submit for Approval</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            <Card className="mt-4 bg-card border-border">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div className="relative w-64">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search records..." className="pl-8 bg-secondary/50 border-border/50" />
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  v3 — last modified 12 May 2025
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="border-b border-border text-muted-foreground">
                        <th className="pb-3 font-medium">SKU</th>
                        <th className="pb-3 font-medium">Product Name</th>
                        <th className="pb-3 font-medium text-right">List Price</th>
                        <th className="pb-3 font-medium text-right">Contract Price</th>
                        <th className="pb-3 font-medium">Effective Date</th>
                        <th className="pb-3 font-medium">Status</th>
                        <th className="pb-3 font-medium text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                      {pricingData.map((row, i) => (
                        <tr key={i} className="hover:bg-secondary/50">
                          <td className="py-3 font-mono text-xs">{row.id}</td>
                          <td className="py-3">{row.name}</td>
                          <td className="py-3 text-right">${row.listPrice}</td>
                          <td className="py-3 text-right font-medium text-primary">${row.contractPrice}</td>
                          <td className="py-3">{row.effectiveDate}</td>
                          <td className="py-3"><Badge variant="outline">{row.status}</Badge></td>
                          <td className="py-3 text-right">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                              <Edit2 className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </Tabs>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Approval Matrix Rules</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="p-3 bg-secondary/30 rounded-md border border-border/50">
                  <div className="font-medium mb-1">Standard Price Change</div>
                  <div className="text-muted-foreground">Requires: Finance Manager</div>
                </div>
                <div className="p-3 bg-secondary/30 rounded-md border border-border/50">
                  <div className="font-medium mb-1">New Product Listing</div>
                  <div className="text-muted-foreground">Requires: Commercial Director</div>
                </div>
                <div className="p-3 bg-secondary/30 rounded-md border border-border/50">
                  <div className="font-medium mb-1">Distribution Fee Update</div>
                  <div className="text-muted-foreground">Requires: Finance Director</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="bg-card border-border h-full">
            <CardHeader>
              <CardTitle className="text-lg">Maker-Checker Queue</CardTitle>
              <p className="text-xs text-muted-foreground">Pending your approval</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingRequests.map((req, i) => (
                <div key={i} className="p-3 bg-secondary/50 rounded-lg border border-border">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-[10px]">{req.type}</Badge>
                    <span className="text-[10px] text-muted-foreground">{req.requestedBy}</span>
                  </div>
                  <div className="font-mono text-xs mb-2">{req.sku}</div>
                  <div className="flex items-center gap-2 text-xs mb-3 bg-background p-2 rounded">
                    <span className="line-through text-muted-foreground">{req.oldVal}</span>
                    <span className="text-muted-foreground">→</span>
                    <span className="text-primary font-medium">{req.newVal}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="w-full bg-green-600 hover:bg-green-700 text-white h-7">
                      <Check className="w-3 h-3 mr-1" /> Approve
                    </Button>
                    <Button size="sm" variant="destructive" className="w-full h-7">
                      <X className="w-3 h-3 mr-1" /> Reject
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
