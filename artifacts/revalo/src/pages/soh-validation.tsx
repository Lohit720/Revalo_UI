import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from "recharts";
import { Info, ShieldCheck, Check, X } from "lucide-react";
import { SKUS } from "@/data/mockData";

export default function SohValidation() {
  const pieData = [
    { name: "Verified", value: 15, color: "hsl(142 71% 45%)" }, // green
    { name: "Date Mismatch", value: 1, color: "hsl(39 100% 50%)" }, // amber
    { name: "Qty Discrepancy", value: 1, color: "hsl(24 98% 50%)" }, // orange
    { name: "Invalid Change", value: 1, color: "hsl(0 84% 60%)" } // red
  ];

  const validations = SKUS.map((sku, i) => {
    const before = Math.random() * 50 + 20;
    const after = before - (Math.random() * 5 + 1);
    
    // Create some errors
    const isDateErr = i === 1;
    const isQtyErr = i === 3;
    const isTypeErr = i === 5;
    
    return {
      sku: sku.id,
      name: sku.name,
      pbsBefore: before.toFixed(2),
      pbsAfter: isTypeErr ? (before + 2).toFixed(2) : after.toFixed(2),
      date: isDateErr ? "02 Apr 2025" : "01 Apr 2025",
      type: isTypeErr ? "Increase" : "Decrease",
      qtyClaimed: isQtyErr ? 500 : 450,
      qtyVerified: 450,
      status: isTypeErr || isQtyErr || isDateErr ? "Exception" : "Verified",
      checks: {
        price: true,
        date: !isDateErr,
        qty: !isQtyErr,
        type: !isTypeErr
      }
    };
  });

  return (
    <div className="space-y-6">
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex gap-3 text-primary">
        <Info className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm">
          SOH (Stock on Hold) claims are processed bi-annually during PBS price reductions.
        </p>
      </div>

      <div className="flex justify-end">
        <Select defaultValue="h1-2025">
          <SelectTrigger className="w-[200px] bg-card">
            <SelectValue placeholder="Select Period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="h1-2025">H1 2025 (Jan–Jun)</SelectItem>
            <SelectItem value="h2-2024">H2 2024 (Jul–Dec)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Total SOH Claims</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">18</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Price Reductions</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-green-500">16</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Dates Valid</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-green-500">17</div></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2"><CardTitle className="text-xs font-medium text-muted-foreground uppercase">Qty Verified</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold text-amber-500">15</div></CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-3 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              SOH Validation Engine
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="pb-3 font-medium">SKU / Product</th>
                    <th className="pb-3 font-medium text-right">PBS Before</th>
                    <th className="pb-3 font-medium text-right">PBS After</th>
                    <th className="pb-3 font-medium">Validation Checks</th>
                    <th className="pb-3 font-medium text-right">Qty Claimed</th>
                    <th className="pb-3 font-medium text-right">Qty Verified</th>
                    <th className="pb-3 font-medium text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {validations.map((v, i) => (
                    <tr key={i} className="hover:bg-secondary/50">
                      <td className="py-3">
                        <div className="font-mono text-xs">{v.sku}</div>
                        <div className="text-muted-foreground">{v.name}</div>
                      </td>
                      <td className="py-3 text-right">${v.pbsBefore}</td>
                      <td className="py-3 text-right">${v.pbsAfter}</td>
                      <td className="py-3">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                          <div className={`flex items-center gap-1 ${v.checks.price ? 'text-green-500' : 'text-destructive'}`}>
                            {v.checks.price ? <Check className="w-3 h-3"/> : <X className="w-3 h-3"/>} Price Record
                          </div>
                          <div className={`flex items-center gap-1 ${v.checks.date ? 'text-green-500' : 'text-amber-500'}`}>
                            {v.checks.date ? <Check className="w-3 h-3"/> : <X className="w-3 h-3"/>} Eff. Date
                          </div>
                          <div className={`flex items-center gap-1 ${v.checks.qty ? 'text-green-500' : 'text-orange-500'}`}>
                            {v.checks.qty ? <Check className="w-3 h-3"/> : <X className="w-3 h-3"/>} Qty Match
                          </div>
                          <div className={`flex items-center gap-1 ${v.checks.type ? 'text-green-500' : 'text-destructive'}`}>
                            {v.checks.type ? <Check className="w-3 h-3"/> : <X className="w-3 h-3"/>} Decrease
                          </div>
                        </div>
                      </td>
                      <td className={`py-3 text-right ${!v.checks.qty ? 'text-orange-500 font-bold' : ''}`}>{v.qtyClaimed}</td>
                      <td className="py-3 text-right text-muted-foreground">{v.qtyVerified}</td>
                      <td className="py-3 text-center">
                        <Badge variant="outline" className={v.status === 'Verified' ? 'border-green-500 text-green-500' : 'border-amber-500 text-amber-500'}>
                          {v.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg">Validation Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--popover))', borderColor: 'hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: '12px' }}/>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
