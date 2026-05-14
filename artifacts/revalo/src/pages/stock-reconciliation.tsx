import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, PackageSearch, Info } from "lucide-react";
import { SKUS, WHOLESALERS, CATEGORIES } from "@/data/mockData";

export default function StockReconciliation() {
  const stockReport = SKUS.map((sku, i) => {
    const opening = Math.floor(Math.random() * 5000) + 1000;
    const purchases = Math.floor(Math.random() * 2000) + 500;
    const sales = Math.floor(Math.random() * 3000) + 1000;
    const closing = opening + purchases - sales;
    return {
      sku: sku.id,
      opening,
      purchases,
      sales,
      closing,
      date: "31 Mar 2025"
    };
  });

  const claimsSubmitted = SKUS.map((sku, i) => {
    return {
      sku: sku.id,
      period: "Q1 2025",
      qtyClaimed: Math.floor(Math.random() * 3000) + 500,
      type: CATEGORIES[i % CATEGORIES.length]
    };
  });

  const discrepancies = SKUS.map((sku, i) => {
    const closing = stockReport[i].closing;
    const claimed = claimsSubmitted[i].qtyClaimed;
    const maxLogical = closing + Math.floor(closing * 0.1); // 10% buffer
    const variance = claimed - maxLogical;
    const overClaimed = variance > 0;

    return {
      sku: sku.id,
      closing,
      claimed,
      maxLogical,
      variance,
      overClaimed
    };
  });

  return (
    <div className="space-y-6">
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex gap-3 text-primary">
        <Info className="w-5 h-5 flex-shrink-0" />
        <p className="text-sm">
          Validates whether wholesalers are claiming more products than they logically possess, cross-referencing sales data with inventory on hand.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg">Wholesaler Stock Report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="pb-3 font-medium">SKU</th>
                    <th className="pb-3 font-medium text-right">Opening</th>
                    <th className="pb-3 font-medium text-right">Purchases</th>
                    <th className="pb-3 font-medium text-right">Sales Out</th>
                    <th className="pb-3 font-medium text-right text-primary">Closing</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {stockReport.map((row, i) => (
                    <tr key={i} className="hover:bg-secondary/50">
                      <td className="py-3 font-mono text-xs">{row.sku}</td>
                      <td className="py-3 text-right">{row.opening}</td>
                      <td className="py-3 text-right text-green-500">+{row.purchases}</td>
                      <td className="py-3 text-right text-amber-500">-{row.sales}</td>
                      <td className="py-3 text-right font-bold text-primary">{row.closing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg">Claims Submitted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="pb-3 font-medium">SKU</th>
                    <th className="pb-3 font-medium">Period</th>
                    <th className="pb-3 font-medium text-right">Qty Claimed</th>
                    <th className="pb-3 font-medium">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {claimsSubmitted.map((row, i) => (
                    <tr key={i} className="hover:bg-secondary/50">
                      <td className="py-3 font-mono text-xs">{row.sku}</td>
                      <td className="py-3">{row.period}</td>
                      <td className="py-3 text-right font-medium">{row.qtyClaimed}</td>
                      <td className="py-3"><Badge variant="outline">{row.type}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <PackageSearch className="w-5 h-5 text-primary" />
            Reconciliation & Discrepancy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="pb-3 font-medium">SKU</th>
                  <th className="pb-3 font-medium text-right">Closing Stock</th>
                  <th className="pb-3 font-medium text-right">Qty Claimed</th>
                  <th className="pb-3 font-medium text-right">Max Logically Claimable</th>
                  <th className="pb-3 font-medium text-right">Variance</th>
                  <th className="pb-3 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {discrepancies.map((row, i) => (
                  <tr key={i} className={`hover:bg-secondary/50 ${row.overClaimed ? 'bg-destructive/5' : ''}`}>
                    <td className="py-3 font-mono text-xs">{row.sku}</td>
                    <td className="py-3 text-right text-muted-foreground">{row.closing}</td>
                    <td className="py-3 text-right font-medium">{row.claimed}</td>
                    <td className="py-3 text-right text-muted-foreground">{row.maxLogical}</td>
                    <td className={`py-3 text-right font-mono ${row.overClaimed ? 'text-destructive font-bold' : 'text-green-500'}`}>
                      {row.variance > 0 ? `+${row.variance}` : row.variance}
                    </td>
                    <td className="py-3 text-center">
                      {row.overClaimed ? (
                        <Badge variant="destructive" className="bg-destructive/20 text-destructive hover:bg-destructive/30">Over-Claim Flag</Badge>
                      ) : (
                        <Badge variant="outline" className="border-green-500/50 text-green-500">Verified</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.1)]">
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-lg flex items-center gap-2 text-amber-500">
            <AlertCircle className="w-5 h-5" />
            AI Anomaly Alerts
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4 space-y-3">
          <div className="flex items-start gap-3 p-3 bg-secondary/30 rounded-lg border border-border">
            <Badge variant="destructive" className="mt-0.5">Critical</Badge>
            <div>
              <div className="font-medium">Illogical inventory movement detected — SKU-AML-500 | Sigma Healthcare</div>
              <div className="text-xs text-muted-foreground mt-1">Claimed volume exceeds historical 12-month average by 400% without corresponding purchase history.</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-secondary/30 rounded-lg border border-border">
            <Badge className="bg-orange-500/20 text-orange-500 hover:bg-orange-500/30 border-none mt-0.5">High</Badge>
            <div>
              <div className="font-medium">Over-claiming pattern identified — SKU-RVX-10 | API Healthcare</div>
              <div className="text-xs text-muted-foreground mt-1">340% above logical limit based on closing stock reports from previous period.</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-secondary/30 rounded-lg border border-border">
            <Badge className="bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 border-none mt-0.5">Medium</Badge>
            <div>
              <div className="font-medium">Suspicious stock behaviour — SKU-MTF-850 | Ebos Group</div>
              <div className="text-xs text-muted-foreground mt-1">Closing stock reported as zero post-claim despite consistent monthly sales velocity.</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
