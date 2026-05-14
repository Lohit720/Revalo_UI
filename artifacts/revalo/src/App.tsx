import React, { useEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";

import Layout from "@/components/Layout";
import Dashboard from "@/pages/dashboard";
import ClaimsIngestion from "@/pages/claims-ingestion";
import MasterData from "@/pages/master-data";
import AiCategorisation from "@/pages/ai-categorisation";
import Reconciliation from "@/pages/reconciliation";
import SohValidation from "@/pages/soh-validation";
import StockReconciliation from "@/pages/stock-reconciliation";
import ReturnsValidation from "@/pages/returns-validation";
import WorkflowApprovals from "@/pages/workflow-approvals";
import Reporting from "@/pages/reporting";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/">
          <Layout><Dashboard /></Layout>
        </Route>
        <Route path="/claims-ingestion">
          <Layout><ClaimsIngestion /></Layout>
        </Route>
        <Route path="/master-data">
          <Layout><MasterData /></Layout>
        </Route>
        <Route path="/ai-categorisation">
          <Layout><AiCategorisation /></Layout>
        </Route>
        <Route path="/reconciliation">
          <Layout><Reconciliation /></Layout>
        </Route>
        <Route path="/soh-validation">
          <Layout><SohValidation /></Layout>
        </Route>
        <Route path="/stock-reconciliation">
          <Layout><StockReconciliation /></Layout>
        </Route>
        <Route path="/returns-validation">
          <Layout><ReturnsValidation /></Layout>
        </Route>
        <Route path="/workflow-approvals">
          <Layout><WorkflowApprovals /></Layout>
        </Route>
        <Route path="/reporting">
          <Layout><Reporting /></Layout>
        </Route>
        <Route>
          <Layout><NotFound /></Layout>
        </Route>
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
