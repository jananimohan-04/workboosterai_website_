import React, { useState, useEffect } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Users, 
  Clock, 
  Search, 
  Download, 
  Trash2, 
  RefreshCw, 
  TrendingUp, 
  User, 
  Phone, 
  MessageSquare, 
  Calendar,
  Layers,
  Award,
  ChevronDown,
  LayoutDashboard,
  KanbanSquare,
  ClipboardList,
  BarChart3,
  Settings,
  PlusCircle,
  AlertCircle,
  UserCheck,
  Edit3,
  X
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from "@/components/ui/alert-dialog";

interface Activity {
  timestamp: string;
  type: string;
  note: string;
}

interface Lead {
  id: number;
  full_name: string;
  company_name: string;
  mobile_number: string;
  employee_count: string;
  monthly_revenue: string;
  repetitive_process: string;
  hours_spent: string;
  willing_to_invest: string;
  process_description: string;
  status: string;
  ip_address: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  landing_page_url: string | null;
  created_at: string;
  assigned_to: string;
  next_followup_date: string | null;
  followup_notes: string | null;
  reminder_status: string;
  activities: Activity[];
}

export default function AutomationOpportunitiesAdmin() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "leads" | "pipeline" | "followups" | "reports" | "settings">("dashboard");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  
  // Modals state
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);
  const [activityModalLead, setActivityModalLead] = useState<Lead | null>(null);
  const [newActivity, setNewActivity] = useState({ type: "Call Log", note: "" });
  const [followupModalLead, setFollowupModalLead] = useState<Lead | null>(null);
  const [followupData, setFollowupData] = useState({ nextFollowupDate: "", followupNotes: "", reminderStatus: "Pending" });
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);

  // Sales agents list (mock for settings/assignment)
  const [salesAgents, setSalesAgents] = useState<string[]>([
    "Janani Mohan",
    "Rahul Sharma",
    "Amit Patel",
    "Priya Rao",
    "Siddharth Sen"
  ]);

  // Lead stages for Kanban
  const leadStages = [
    { label: "New Lead", value: "New", color: "bg-blue-50 text-blue-700 border-blue-200", badge: "bg-blue-100 text-blue-800" },
    { label: "Contacted", value: "Contacted", color: "bg-amber-50 text-amber-700 border-amber-200", badge: "bg-amber-100 text-amber-800" },
    { label: "Qualified", value: "Qualified", color: "bg-purple-50 text-purple-700 border-purple-200", badge: "bg-purple-100 text-purple-800" },
    { label: "Assessment Scheduled", value: "Assessment Scheduled", color: "bg-orange-50 text-orange-700 border-orange-200", badge: "bg-orange-100 text-orange-800" },
    { label: "Proposal Sent", value: "Proposal Sent", color: "bg-yellow-50 text-yellow-700 border-yellow-200", badge: "bg-yellow-100 text-yellow-800" },
    { label: "Won", value: "Won", color: "bg-emerald-50 text-emerald-700 border-emerald-200", badge: "bg-emerald-100 text-emerald-800" },
    { label: "Lost", value: "Lost", color: "bg-rose-50 text-rose-700 border-rose-200", badge: "bg-rose-100 text-rose-800" }
  ];

  // Fetch leads
  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/leads/list`);
      const result = await response.json();
      if (result.success) {
        setLeads(result.data);
      } else {
        toast.error("Failed to load pipeline leads");
      }
    } catch (error) {
      console.error("Error loading leads:", error);
      toast.error("Failed to connect to backend server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Update lead status
  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      const response = await fetch(`/api/leads/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
      const result = await response.json();
      if (result.success) {
        toast.success(`Lead moved to ${newStatus}`);
        setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
        await handleAddActivityLog(id, "System", `Moved status to ${newStatus}`);
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error updating status");
    }
  };

  // Assign agent
  const handleAgentAssignment = async (id: number, agentName: string) => {
    try {
      const response = await fetch(`/api/leads/${id}/assign`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assignedTo: agentName })
      });
      const result = await response.json();
      if (result.success) {
        toast.success(`Assigned to ${agentName}`);
        setLeads(prev => prev.map(l => l.id === id ? { ...l, assigned_to: agentName } : l));
        await handleAddActivityLog(id, "System", `Assigned lead to sales agent: ${agentName}`);
      } else {
        toast.error("Failed to assign agent");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Update lead followup
  const handleSaveFollowup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!followupModalLead) return;

    try {
      const response = await fetch(`/api/leads/${followupModalLead.id}/followup`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nextFollowupDate: followupData.nextFollowupDate,
          followupNotes: followupData.followupNotes,
          reminderStatus: followupData.reminderStatus
        })
      });
      const result = await response.json();
      if (result.success) {
        toast.success("Follow-up schedule saved");
        setLeads(prev => prev.map(l => l.id === followupModalLead.id ? { 
          ...l, 
          next_followup_date: followupData.nextFollowupDate,
          followup_notes: followupData.followupNotes,
          reminder_status: followupData.reminderStatus 
        } : l));
        
        await handleAddActivityLog(
          followupModalLead.id, 
          "Call Log", 
          `Scheduled next follow-up for ${new Date(followupData.nextFollowupDate).toLocaleDateString()}. Note: ${followupData.followupNotes}`
        );
        
        setFollowupModalLead(null);
      } else {
        toast.error("Failed to update follow-up");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error setting follow-up");
    }
  };

  // Add activity log manually
  const handleAddActivityLog = async (leadId: number, type: string, note: string) => {
    try {
      const response = await fetch(`/api/leads/${leadId}/activities`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, note })
      });
      const result = await response.json();
      if (result.success) {
        setLeads(prev => prev.map(l => l.id === leadId ? result.data : l));
        if (selectedLead && selectedLead.id === leadId) {
          setSelectedLead(result.data);
        }
      }
    } catch (error) {
      console.error(error);
    }
  };

  const submitManualActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activityModalLead || !newActivity.note.trim()) return;

    await handleAddActivityLog(activityModalLead.id, newActivity.type, newActivity.note.trim());
    toast.success("Activity log saved");
    setNewActivity({ type: "Call Log", note: "" });
    setActivityModalLead(null);
  };

  // Edit lead details
  const handleEditDetails = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLead) return;

    try {
      const response = await fetch(`/api/leads/${editingLead.id}/details`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: editingLead.full_name,
          companyName: editingLead.company_name,
          mobileNumber: editingLead.mobile_number,
          employeeCount: editingLead.employee_count,
          monthlyRevenue: editingLead.monthly_revenue,
          repetitiveProcess: editingLead.repetitive_process,
          hoursSpent: editingLead.hours_spent,
          willingToInvest: editingLead.willing_to_invest,
          processDescription: editingLead.process_description
        })
      });
      const result = await response.json();
      if (result.success) {
        toast.success("Lead details updated successfully");
        setLeads(prev => prev.map(l => l.id === editingLead.id ? result.data : l));
        setEditingLead(null);
      } else {
        toast.error("Failed to save changes");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error saving lead details");
    }
  };

  // Delete lead
  const handleDeleteLead = async (lead: Lead) => {
    try {
      const response = await fetch(`/api/leads/${lead.id}`, { method: "DELETE" });
      const result = await response.json();
      if (result.success) {
        setLeads(prev => prev.filter(l => l.id !== lead.id));
        if (selectedLead?.id === lead.id) setSelectedLead(null);
        setLeadToDelete(null);

        // Show toast with Undo action
        toast.success(`Lead "${lead.full_name}" deleted successfully`, {
          duration: 12000, // 12 seconds to click Undo
          action: {
            label: "Undo",
            onClick: async () => {
              try {
                const restoreResponse = await fetch("/api/leads/submit", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    fullName: lead.full_name,
                    companyName: lead.company_name,
                    mobileNumber: lead.mobile_number,
                    employeeCount: lead.employee_count,
                    monthlyRevenue: lead.monthly_revenue,
                    repetitiveProcess: lead.repetitive_process,
                    hoursSpent: lead.hours_spent,
                    willingToInvest: lead.willing_to_invest,
                    processDescription: lead.process_description,
                    utmSource: lead.utm_source,
                    utmMedium: lead.utm_medium,
                    utmCampaign: lead.utm_campaign,
                    landingPageUrl: lead.landing_page_url
                  })
                });
                const restoreResult = await restoreResponse.json();
                if (restoreResult.success) {
                  toast.success("Lead restored successfully!");
                  fetchLeads(); // reload list
                } else {
                  toast.error("Failed to restore lead");
                }
              } catch (err) {
                console.error("Error restoring lead:", err);
                toast.error("Error restoring lead");
              }
            }
          }
        });
      } else {
        toast.error("Failed to delete lead");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error deleting lead");
    }
  };

  // Filtered Leads
  const filteredLeads = leads.filter(l => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      l.full_name.toLowerCase().includes(query) ||
      l.company_name.toLowerCase().includes(query) ||
      l.mobile_number.includes(query) ||
      l.repetitive_process.toLowerCase().includes(query);
    const matchesStatus = statusFilter ? l.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  // Follow-up Filtering
  const todayStr = new Date().toISOString().split("T")[0];
  const followupsToday = leads.filter(l => l.next_followup_date && l.next_followup_date.split("T")[0] === todayStr);
  const followupsOverdue = leads.filter(l => l.next_followup_date && l.next_followup_date.split("T")[0] < todayStr && l.status !== "Won" && l.status !== "Lost");
  const followupsUpcoming = leads.filter(l => l.next_followup_date && l.next_followup_date.split("T")[0] > todayStr);

  // Metrics counts
  const totalLeadsCount = leads.length;
  const newLeads = leads.filter(l => l.status === "New").length;
  const contactedLeads = leads.filter(l => l.status === "Contacted").length;
  const qualifiedLeads = leads.filter(l => l.status === "Qualified" || l.status === "Assessment Scheduled").length;
  const proposalLeads = leads.filter(l => l.status === "Proposal Sent").length;
  const wonLeads = leads.filter(l => l.status === "Won").length;
  const lostLeads = leads.filter(l => l.status === "Lost").length;

  // Source Stats (reports)
  const sourceMap: Record<string, number> = {};
  leads.forEach(l => {
    const src = l.utm_source || "Direct/Organic";
    sourceMap[src] = (sourceMap[src] || 0) + 1;
  });

  // CSV Export
  const handleExportCSV = () => {
    if (leads.length === 0) {
      toast.info("No leads to export.");
      return;
    }
    const headers = [
      "Lead ID", "Date Submitted", "Full Name", "Company Name", "Mobile Number",
      "Employees", "Monthly Revenue", "Repetitive Process", "Hours Spent", "Willing to Invest",
      "Description", "Status", "Assigned To", "Next Followup", "Followup Notes"
    ];
    const rows = leads.map(l => [
      l.id,
      new Date(l.created_at).toLocaleDateString(),
      `"${l.full_name}"`,
      `"${l.company_name}"`,
      `"${l.mobile_number}"`,
      `"${l.employee_count}"`,
      `"${l.monthly_revenue}"`,
      `"${l.repetitive_process}"`,
      `"${l.hours_spent}"`,
      `"${l.willing_to_invest}"`,
      `"${l.process_description.replace(/"/g, '""')}"`,
      `"${l.status}"`,
      `"${l.assigned_to}"`,
      l.next_followup_date ? new Date(l.next_followup_date).toLocaleDateString() : "",
      `"${l.followup_notes || ""}"`
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = `WorkBooster_Audit_Pipeline_${todayStr}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Pipeline CSV exported");
  };

  const getStatusBadgeStyle = (status: string) => {
    switch (status) {
      case "New": return "bg-blue-100 text-blue-800";
      case "Contacted": return "bg-amber-100 text-amber-800";
      case "Qualified": return "bg-purple-100 text-purple-800";
      case "Assessment Scheduled": return "bg-orange-100 text-orange-850";
      case "Proposal Sent": return "bg-yellow-100 text-yellow-850";
      case "Won": return "bg-emerald-100 text-emerald-800 font-bold";
      case "Lost": return "bg-rose-100 text-rose-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-b from-background to-muted/30 text-foreground font-sans">
      
      {/* Brand Hero Header */}
      <section className="gradient-hero py-12 md:py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-4 max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <Users size={16} />
              Lead CRM Dashboard
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">
              Audit Leads Funnel
            </h1>
            <p className="text-lg text-muted-foreground">
              Manage Meta Ads prospects from inquiry through assessment, proposal, and closure
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Tab Controls */}
      <div className="py-6 border-b border-border bg-card/60 backdrop-blur sticky top-16 z-20">
        <div className="container mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
              { id: "leads", label: "Leads Directory", icon: Users },
              { id: "pipeline", label: "Kanban Board", icon: KanbanSquare },
              { id: "followups", label: "Follow-Ups", icon: ClipboardList },
              { id: "reports", label: "Reports & Ratios", icon: BarChart3 },
              { id: "settings", label: "Settings", icon: Settings },
            ].map(t => (
              <Button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                variant={activeTab === t.id ? "default" : "ghost"}
                size="sm"
                className="gap-1.5"
              >
                <t.icon size={15} />
                {t.label}
              </Button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={fetchLeads}
              variant="outline"
              size="sm"
              className="h-9"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            </Button>
            <Button
              onClick={handleExportCSV}
              variant="outline"
              size="sm"
              className="gap-1.5 h-9"
            >
              <Download size={14} /> Export CSV
            </Button>
          </div>
        </div>
      </div>

      {/* Workspace Area */}
      <div className="container mx-auto px-4 py-8">
        
        {loading ? (
          <div className="py-24 text-center">
            <RefreshCw className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
            <p className="text-muted-foreground text-sm">Laying out CRM pipelines...</p>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto space-y-8">

            {/* TAB 1: DASHBOARD */}
            {activeTab === "dashboard" && (
              <div className="space-y-8 animate-fade-in">
                
                {/* Metrics Cards */}
                <AnimatedSection className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Opportunities", value: totalLeadsCount, icon: Users, color: "from-primary to-blue-600" },
                    { label: "New Inquiries", value: newLeads, icon: AlertCircle, color: "from-blue-400 to-indigo-500" },
                    { label: "Qualified Leads", value: qualifiedLeads, icon: UserCheck, color: "from-purple-500 to-pink-500" },
                    { label: "Won Accounts", value: wonLeads, icon: Award, color: "from-green-500 to-teal-500" },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ y: -3, scale: 1.02 }}
                      className="relative overflow-hidden rounded-xl bg-card border border-border/50 p-6 shadow-card"
                    >
                      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -mr-10 -mt-10`}></div>
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-lg bg-gradient-to-br ${stat.color}`}>
                          <stat.icon className="text-white" size={20} />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-slate-850">{stat.value}</p>
                          <p className="text-xs text-muted-foreground">{stat.label}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatedSection>

                {/* Followups section */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <Clock className="text-amber-500" size={18} /> Today's Urgent Follow-Ups ({followupsToday.length})
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {followupsToday.length === 0 ? (
                      <p className="text-muted-foreground text-sm italic">All followups are up-to-date today!</p>
                    ) : (
                      <div className="divide-y divide-border">
                        {followupsToday.map(l => (
                          <div key={l.id} className="py-3.5 flex justify-between items-center text-sm">
                            <div>
                              <span className="font-bold text-slate-800">{l.full_name}</span>{" "}
                              <span className="text-muted-foreground">({l.company_name})</span>
                              <p className="text-xs text-muted-foreground mt-0.5">{l.followup_notes || "No notes attached"}</p>
                            </div>
                            <Button
                              onClick={() => {
                                setFollowupData({ nextFollowupDate: l.next_followup_date || "", followupNotes: l.followup_notes || "", reminderStatus: l.reminder_status });
                                setFollowupModalLead(l);
                              }}
                              variant="outline"
                              size="sm"
                            >
                              Reschedule
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Recent Leads */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Recent Inquiries</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-border text-muted-foreground font-semibold">
                            <th className="pb-3 px-3">Date</th>
                            <th className="pb-3 px-3">Name</th>
                            <th className="pb-3 px-3">Company</th>
                            <th className="pb-3 px-3">Process</th>
                            <th className="pb-3 px-3">Status</th>
                            <th className="pb-3 px-3 text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {leads.slice(0, 5).map(l => (
                            <tr key={l.id} className="hover:bg-muted/30">
                              <td className="py-3 px-3 text-xs text-muted-foreground">{new Date(l.created_at).toLocaleDateString()}</td>
                              <td className="py-3 px-3 font-semibold text-slate-800">{l.full_name}</td>
                              <td className="py-3 px-3 text-slate-650">{l.company_name}</td>
                              <td className="py-3 px-3"><span className="bg-primary/5 text-primary px-2 py-0.5 rounded text-xs">{l.repetitive_process}</span></td>
                              <td className="py-3 px-3">
                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusBadgeStyle(l.status)}`}>
                                  {l.status}
                                </span>
                              </td>
                              <td className="py-3 px-3 text-right">
                                <Button 
                                  onClick={() => setSelectedLead(l)}
                                  variant="ghost"
                                  size="sm"
                                  className="text-primary hover:text-primary-foreground"
                                >
                                  View Details
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {/* Pipelines Funnels & Conversion reports */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Leads Pipeline Stage funnel</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {leadStages.map(stage => {
                        const count = leads.filter(l => l.status === stage.value).length;
                        const pct = totalLeadsCount > 0 ? (count / totalLeadsCount) * 100 : 0;
                        return (
                          <div key={stage.value} className="space-y-1">
                            <div className="flex justify-between text-xs font-medium">
                              <span className="text-slate-600">{stage.label}</span>
                              <span className="font-bold text-slate-800">{count}</span>
                            </div>
                            <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                              <div className="bg-primary h-full rounded-full" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Campaign Lead Sources</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {Object.entries(sourceMap).map(([src, count]) => (
                        <div key={src} className="flex justify-between items-center text-xs border-b border-border pb-2.5 last:border-0 last:pb-0">
                          <span className="text-slate-600 font-semibold">{src}</span>
                          <span className="font-bold text-slate-800 bg-muted px-2 py-0.5 rounded">{count} leads</span>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                </div>

              </div>
            )}

            {/* TAB 2: LEADS DIRECTORY TABLE */}
            {activeTab === "leads" && (
              <div className="space-y-6 animate-fade-in">
                
                {/* Filters */}
                <Card>
                  <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center">
                    <div className="flex-1 relative w-full">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input 
                        type="text"
                        placeholder="Search name, company, or phone..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    <select
                      value={statusFilter}
                      onChange={e => setStatusFilter(e.target.value)}
                      className="h-10 px-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm w-full md:w-48"
                    >
                      <option value="">All Statuses</option>
                      {leadStages.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </CardContent>
                </Card>

                {/* Main Table */}
                <Card>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-border bg-muted/20 text-slate-650 font-bold uppercase tracking-wider text-xs">
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Company</th>
                            <th className="px-6 py-4">Mobile</th>
                            <th className="px-6 py-4">Employees</th>
                            <th className="px-6 py-4">Monthly Rev</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Assigned To</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {filteredLeads.map(l => (
                            <tr key={l.id} className="hover:bg-muted/20 transition-colors">
                              <td className="px-6 py-4 text-xs text-muted-foreground">#{l.id}</td>
                              <td className="px-6 py-4 text-xs text-muted-foreground">{new Date(l.created_at).toLocaleDateString()}</td>
                              <td className="px-6 py-4 font-bold text-slate-800">{l.full_name}</td>
                              <td className="px-6 py-4 text-slate-700">{l.company_name}</td>
                              <td className="px-6 py-4 text-slate-650 font-mono">{l.mobile_number}</td>
                              <td className="px-6 py-4 text-slate-650">{l.employee_count}</td>
                              <td className="px-6 py-4 text-slate-650">{l.monthly_revenue}</td>
                              
                              {/* Status badge inline dropdown */}
                              <td className="px-6 py-4">
                                <select
                                  value={l.status}
                                  onChange={e => handleStatusChange(l.id, e.target.value)}
                                  className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer hover:bg-muted focus:outline-none appearance-none pr-6 bg-card`}
                                >
                                  {leadStages.map(s => (
                                    <option key={s.value} value={s.value}>{s.label}</option>
                                  ))}
                                </select>
                              </td>

                              {/* Assignment Selection */}
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-2">
                                  <select
                                    value={l.assigned_to}
                                    onChange={e => handleAgentAssignment(l.id, e.target.value)}
                                    className="border border-input rounded px-2 py-1 text-xs bg-background cursor-pointer focus:outline-none"
                                  >
                                    <option value="Unassigned">Unassigned</option>
                                    {salesAgents.map(agent => (
                                      <option key={agent} value={agent}>{agent}</option>
                                    ))}
                                  </select>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-7 w-7 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                                    onClick={() => setLeadToDelete(l)}
                                    title="Delete Lead"
                                  >
                                    <Trash2 size={13} />
                                  </Button>
                                </div>
                              </td>

                              {/* Inline actions */}
                              <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-1">
                                  <Button
                                    onClick={() => setSelectedLead(l)}
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 px-2 text-primary"
                                  >
                                    View
                                  </Button>
                                  <Button
                                    onClick={() => setEditingLead(l)}
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0"
                                    title="Edit Lead"
                                  >
                                    <Edit3 size={14} />
                                  </Button>
                                  <Button
                                    onClick={() => {
                                      setActivityModalLead(l);
                                      setNewActivity({ type: "Call Log", note: "" });
                                    }}
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0 text-sky-655"
                                    title="Log Call"
                                  >
                                    <Phone size={14} />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0 text-emerald-600 hover:text-emerald-700"
                                    onClick={() => window.open(`https://wa.me/91${l.mobile_number}?text=Hi%20${encodeURIComponent(l.full_name)}%2C%20this%20is%20WorkBooster%20AI.%20We%20received%20your%20request%20for%20a%20Free%20AI%20Automation%20Audit.%20When%2520can%2520we%2520schedule%2520our%2520assessment%2520call%253F`, '_blank')}
                                    title="WhatsApp Outreach"
                                  >
                                    <MessageSquare size={14} />
                                  </Button>
                                  
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                                        title="Delete Lead"
                                      >
                                        <Trash2 size={14} />
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>Delete this Lead?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                          This will permanently remove the lead {l.full_name} and all logged activities from the CRM database.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction
                                          onClick={() => handleDeleteLead(l)}
                                          className="bg-red-500 hover:bg-red-600"
                                        >
                                          Delete
                                        </AlertDialogAction>
                                      </AlertDialogFooter>
                                    </AlertDialogContent>
                                  </AlertDialog>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

              </div>
            )}

              {/* TAB 3: KANBAN PIPELINE BOARD */}
              {activeTab === "pipeline" && (
                <div className="space-y-6 animate-fade-in overflow-x-auto">
                  <div className="flex gap-4 min-w-[1200px] h-[calc(100vh-280px)] items-start py-4">
                    {leadStages.map(stage => {
                      const stageLeads = leads.filter(l => l.status === stage.value);
                      return (
                        <div key={stage.value} className="w-72 bg-card border border-border/80 rounded-xl flex flex-col max-h-full shrink-0 shadow-sm">
                          
                          {/* Stage Header */}
                          <div className={`p-4 border-b border-border flex items-center justify-between rounded-t-xl bg-muted/30`}>
                            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">{stage.label}</span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-muted text-slate-600">
                              {stageLeads.length}
                            </span>
                          </div>

                          {/* Stage Leads Cards */}
                          <div className="p-3 overflow-y-auto space-y-3 flex-1 min-h-[150px]">
                            {stageLeads.length === 0 ? (
                              <div className="py-8 text-center text-muted-foreground text-xs italic">No leads in stage</div>
                            ) : (
                              stageLeads.map(lead => (
                                <div 
                                  key={lead.id}
                                  onClick={() => setSelectedLead(lead)}
                                  className="bg-background hover:bg-muted/10 border border-border p-4 rounded-lg cursor-pointer transition-all space-y-3 shadow-xs hover:border-primary/30"
                                >
                                  <div>
                                    <div className="text-xs font-bold text-slate-800">{lead.full_name}</div>
                                    <div className="text-[10px] text-muted-foreground mt-0.5 font-medium">{lead.company_name}</div>
                                  </div>

                                  <div className="bg-muted/30 p-2 rounded text-[10px] text-primary font-semibold">
                                    {lead.repetitive_process}
                                  </div>

                                  <div className="flex items-center justify-between text-[9px] text-muted-foreground pt-1.5 border-t border-border">
                                    <span>{new Date(lead.created_at).toLocaleDateString()}</span>
                                    <span className="text-primary font-bold bg-primary/5 px-1.5 py-0.5 rounded">{lead.assigned_to}</span>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>

                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 4: FOLLOW-UP CRM */}
              {activeTab === "followups" && (
                <div className="space-y-8 animate-fade-in">
                  
                  {/* Today Follow-ups */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base text-amber-600 flex items-center gap-2">
                        <Clock size={18} /> Today's Follow-up Schedule ({followupsToday.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {followupsToday.length === 0 ? (
                        <p className="text-muted-foreground text-sm italic">Clear! No follow-up tasks left for today.</p>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {followupsToday.map(l => (
                            <div key={l.id} className="bg-card border border-border p-4 rounded-xl space-y-3 shadow-xs">
                              <div className="flex justify-between items-start">
                                <div>
                                  <span className="font-bold text-slate-800 text-xs block">{l.full_name}</span>
                                  <span className="text-[10px] text-muted-foreground block mt-0.5">{l.company_name}</span>
                                </div>
                                <span className="text-[10px] bg-muted text-slate-650 px-2 py-0.5 rounded font-mono font-bold">{l.mobile_number}</span>
                              </div>
                              <p className="text-xs text-slate-600 italic">"{l.followup_notes || 'No follow-up description'}"</p>
                              <div className="flex justify-end gap-2 pt-1 border-t border-border/60">
                                <Button 
                                  onClick={() => {
                                    setFollowupData({ nextFollowupDate: l.next_followup_date || "", followupNotes: l.followup_notes || "", reminderStatus: l.reminder_status });
                                    setFollowupModalLead(l);
                                  }}
                                  variant="outline"
                                  size="sm"
                                  className="h-8 text-xs"
                                >
                                  Postpone
                                </Button>
                                <Button
                                  onClick={async () => {
                                    await handleStatusChange(l.id, "Contacted");
                                    await handleAddActivityLog(l.id, "Call Log", "Follow-up completed successfully.");
                                    toast.success("Follow-up marked completed");
                                  }}
                                  size="sm"
                                  className="h-8 text-xs font-bold"
                                >
                                  Mark Done
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Overdue Follow-ups */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base text-red-600 flex items-center gap-2">
                        <AlertCircle size={18} /> Overdue Alerts ({followupsOverdue.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {followupsOverdue.length === 0 ? (
                        <p className="text-muted-foreground text-sm italic">Awesome! Zero overdue follow-up pipelines.</p>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {followupsOverdue.map(l => (
                            <div key={l.id} className="bg-card border border-red-200 p-4 rounded-xl space-y-3 shadow-xs">
                              <div className="flex justify-between items-start">
                                <div>
                                  <span className="font-bold text-slate-800 text-xs block">{l.full_name}</span>
                                  <span className="text-[10px] text-muted-foreground block mt-0.5">{l.company_name}</span>
                                </div>
                                <span className="text-[10px] bg-rose-50 text-rose-700 px-2 py-0.5 rounded font-mono font-bold">
                                  Due: {l.next_followup_date ? new Date(l.next_followup_date).toLocaleDateString() : ""}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 italic">"{l.followup_notes}"</p>
                              <div className="flex justify-end pt-1 border-t border-border/60">
                                <Button 
                                  onClick={() => {
                                    setFollowupData({ nextFollowupDate: l.next_followup_date || "", followupNotes: l.followup_notes || "", reminderStatus: l.reminder_status });
                                    setFollowupModalLead(l);
                                  }}
                                  variant="outline"
                                  size="sm"
                                  className="h-8 text-xs"
                                >
                                  Reschedule Due
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* Upcoming Follow-ups */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <Calendar className="text-primary" size={18} /> Upcoming Schedules ({followupsUpcoming.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {followupsUpcoming.length === 0 ? (
                        <p className="text-muted-foreground text-sm italic">No future followups scheduled.</p>
                      ) : (
                        <div className="divide-y divide-border">
                          {followupsUpcoming.map(l => (
                            <div key={l.id} className="py-3 flex justify-between items-center text-sm">
                              <div>
                                <span className="font-bold text-slate-800">{l.full_name}</span>{" "}
                                <span className="text-muted-foreground">({l.company_name})</span>
                                <span className="ml-3 text-xs text-primary font-bold">
                                  Planned on: {l.next_followup_date ? new Date(l.next_followup_date).toLocaleDateString() : ""}
                                </span>
                                <p className="text-xs text-muted-foreground mt-0.5">{l.followup_notes}</p>
                              </div>
                              <Button 
                                onClick={() => {
                                  setFollowupData({ nextFollowupDate: l.next_followup_date || "", followupNotes: l.followup_notes || "", reminderStatus: l.reminder_status });
                                  setFollowupModalLead(l);
                                }}
                                variant="ghost"
                                size="sm"
                              >
                                Edit Plan
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                </div>
              )}

              {/* TAB 5: REPORTS & RATIOS */}
              {activeTab === "reports" && (
                <div className="space-y-8 animate-fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Leads by Status Conversion</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3 text-sm">
                        <div className="flex justify-between"><span>Total Pipeline:</span> <span className="font-bold">{totalLeadsCount}</span></div>
                        <div className="flex justify-between"><span>Active Opportunities:</span> <span className="font-bold text-primary">{newLeads + contactedLeads + qualifiedLeads + proposalLeads}</span></div>
                        <div className="flex justify-between"><span>Won Conversions:</span> <span className="font-bold text-emerald-600">{wonLeads}</span></div>
                        <div className="flex justify-between"><span>Lost Deals:</span> <span className="font-bold text-rose-600">{lostLeads}</span></div>
                        <div className="pt-2 flex justify-between border-t border-border font-bold">
                          <span>Conversion Rate:</span>
                          <span className="text-emerald-600">{totalLeadsCount > 0 ? ((wonLeads / totalLeadsCount) * 100).toFixed(1) : 0}%</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Conversion Ratios (Won vs Lost)</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="h-28 flex items-end gap-3 justify-center pb-2">
                          <div className="text-center w-12 space-y-1">
                            <span className="text-xs text-emerald-600 font-bold block">{wonLeads}</span>
                            <div className="bg-emerald-500 w-full rounded-t-md" style={{ height: `${wonLeads * 10}px`, maxHeight: '80px', minHeight: '4px' }} />
                            <span className="text-[10px] text-muted-foreground block font-bold">WON</span>
                          </div>
                          <div className="text-center w-12 space-y-1">
                            <span className="text-xs text-rose-600 font-bold block">{lostLeads}</span>
                            <div className="bg-rose-500 w-full rounded-t-md" style={{ height: `${lostLeads * 10}px`, maxHeight: '80px', minHeight: '4px' }} />
                            <span className="text-[10px] text-muted-foreground block font-bold">LOST</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-sm">Willing to Invest ratio</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        {["Yes", "Maybe", "No"].map(opt => {
                          const count = leads.filter(l => l.willing_to_invest === opt).length;
                          const pct = totalLeadsCount > 0 ? (count / totalLeadsCount) * 100 : 0;
                          return (
                            <div key={opt} className="text-xs space-y-1">
                              <div className="flex justify-between">
                                <span className="text-slate-600">{opt} to Invest</span>
                                <span className="font-bold text-slate-800">{count} ({pct.toFixed(0)}%)</span>
                              </div>
                              <div className="w-full bg-muted h-1.5 rounded-full overflow-hidden">
                                <div className="bg-primary h-full rounded-full" style={{ width: `${pct}%` }} />
                              </div>
                            </div>
                          );
                        })}
                      </CardContent>
                    </Card>

                  </div>
                </div>
              )}

              {/* TAB 6: SETTINGS */}
              {activeTab === "settings" && (
                <div className="space-y-8 animate-fade-in max-w-3xl">
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Sales Agent Assignments</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-xs">
                        Active sales engineers assigned to qualify prospects and schedule AI assessments.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {salesAgents.map(agent => (
                          <div key={agent} className="flex items-center gap-2 bg-muted px-3.5 py-2 rounded-xl text-xs font-semibold">
                            <User className="w-3.5 h-3.5 text-primary" />
                            <span className="text-slate-700">{agent}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">UTM Campaign Tracking</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-muted-foreground text-xs">
                        All lead capture forms auto-parse and capture URL query tracking variables:
                      </p>
                      <div className="bg-muted p-4 rounded-xl font-mono text-[10px] text-slate-650 space-y-1">
                        <div>utm_source: Target search/ad engine (e.g. facebook_ads)</div>
                        <div>utm_medium: Marketing channel (e.g. vertical_creative)</div>
                        <div>utm_campaign: Meta Campaign Name (e.g. Free_AI_Audit_2026)</div>
                      </div>
                    </CardContent>
                  </Card>

                </div>
              )}

            </div>
          )}
        </div>

      {/* ==================================================== */}
      {/* OPERATIONAL MODALS (styled cleanly to match theme) */}
      {/* ==================================================== */}

      {/* MODAL 1: LEAD DETAILS PANEL */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-y-auto shadow-2xl relative p-6 md:p-8 animate-scale-up space-y-6">
            
            <div className="flex justify-between items-start border-b border-border pb-4">
              <div>
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest font-mono">Lead ID: #{selectedLead.id}</span>
                <h2 className="text-2xl font-black text-slate-800">{selectedLead.full_name}</h2>
                <p className="text-xs text-primary font-semibold">{selectedLead.company_name}</p>
              </div>
              <Button 
                onClick={() => setSelectedLead(null)}
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700">
              
              {/* Box A: Contact */}
              <div className="bg-muted/30 p-5 rounded-xl border border-border space-y-3">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-border pb-1.5">A. Contact Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span className="font-semibold text-slate-800">{selectedLead.full_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Company:</span>
                    <span className="font-semibold text-slate-800">{selectedLead.company_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mobile:</span>
                    <span className="font-bold text-primary font-mono">{selectedLead.mobile_number}</span>
                  </div>
                </div>
              </div>

              {/* Box B: Business */}
              <div className="bg-muted/30 p-5 rounded-xl border border-border space-y-3">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-border pb-1.5">B. Business Information</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Employees:</span>
                    <span className="font-semibold text-slate-800">{selectedLead.employee_count}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Revenue:</span>
                    <span className="font-semibold text-slate-800">{selectedLead.monthly_revenue}</span>
                  </div>
                </div>
              </div>

              {/* Box C: Opportunity */}
              <div className="bg-muted/30 p-5 rounded-xl border border-border space-y-3 md:col-span-2">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-border pb-1.5">C. Opportunity Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-2.5">
                  <div className="bg-background p-3 rounded-lg border border-border">
                    <span className="text-muted-foreground text-[10px] block">Repetitive Process:</span>
                    <span className="font-bold text-slate-800 mt-1 block">{selectedLead.repetitive_process}</span>
                  </div>
                  <div className="bg-background p-3 rounded-lg border border-border">
                    <span className="text-muted-foreground text-[10px] block">Weekly Hours:</span>
                    <span className="font-bold text-slate-800 mt-1 block">{selectedLead.hours_spent}</span>
                  </div>
                  <div className="bg-background p-3 rounded-lg border border-border">
                    <span className="text-muted-foreground text-[10px] block">Invest Willingness:</span>
                    <span className="font-bold text-primary mt-1 block">{selectedLead.willing_to_invest}</span>
                  </div>
                </div>
                <div className="bg-background p-4 rounded-xl border border-border">
                  <span className="text-muted-foreground block font-bold text-[10px]">Description:</span>
                  <p className="text-slate-650 leading-relaxed italic mt-1">"{selectedLead.process_description}"</p>
                </div>
              </div>

              {/* Box D: Digital Tracking */}
              <div className="bg-muted/30 p-5 rounded-xl border border-border space-y-3 md:col-span-2">
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-border pb-1.5">D. Campaign Tracking</h3>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <span className="text-[9px] text-muted-foreground block uppercase font-bold">UTM Source</span>
                    <span className="font-mono text-slate-800 font-semibold">{selectedLead.utm_source || "Direct"}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block uppercase font-bold">UTM Medium</span>
                    <span className="font-mono text-slate-800 font-semibold">{selectedLead.utm_medium || "Direct"}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block uppercase font-bold">UTM Campaign</span>
                    <span className="font-mono text-slate-800 font-semibold">{selectedLead.utm_campaign || "Direct"}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block uppercase font-bold">IP Address</span>
                    <span className="font-mono text-slate-800 font-semibold">{selectedLead.ip_address || "None"}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-muted-foreground block uppercase font-bold">Submitted</span>
                    <span className="font-mono text-slate-800 font-semibold">{new Date(selectedLead.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>

              {/* Box E: Follow-Ups */}
              <div className="bg-muted/30 p-5 rounded-xl border border-border space-y-3 md:col-span-2">
                <div className="flex justify-between items-center border-b border-border pb-1.5">
                  <h3 className="text-[10px] font-bold text-slate-550 uppercase tracking-widest">E. Follow-up Operations</h3>
                  <Button
                    onClick={() => {
                      setFollowupData({ nextFollowupDate: selectedLead.next_followup_date || "", followupNotes: selectedLead.followup_notes || "", reminderStatus: selectedLead.reminder_status });
                      setFollowupModalLead(selectedLead);
                    }}
                    variant="ghost"
                    size="sm"
                    className="text-primary h-8 px-2"
                  >
                    Schedule followup
                  </Button>
                </div>
                {selectedLead.next_followup_date ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Followup planned:</span>
                      <span className="font-bold text-amber-600 ml-2">{new Date(selectedLead.next_followup_date).toLocaleDateString()}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">agenda:</span>
                      <span className="text-slate-850 ml-2 font-medium">{selectedLead.followup_notes || "No notes"}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground text-xs italic">No follow-ups scheduled.</p>
                )}
              </div>

              {/* TIMELINE ACTIVITY NOTES */}
              <div className="bg-muted/30 p-5 rounded-xl border border-border space-y-4 md:col-span-2">
                <div className="flex justify-between items-center border-b border-border pb-1.5">
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">F. Notes & Activities Timeline</h3>
                  <Button
                    onClick={() => {
                      setActivityModalLead(selectedLead);
                      setNewActivity({ type: "Call Log", note: "" });
                    }}
                    variant="outline"
                    size="sm"
                    className="gap-1 h-8"
                  >
                    <PlusCircle size={14} /> Log activity
                  </Button>
                </div>
                
                {(!selectedLead.activities || selectedLead.activities.length === 0) ? (
                  <p className="text-muted-foreground italic text-xs">No activity logs recorded yet.</p>
                ) : (
                  <div className="space-y-4 relative pl-4 border-l border-border/80">
                    {selectedLead.activities.map((act, i) => (
                      <div key={i} className="relative space-y-1 text-xs">
                        <div className="absolute -left-6 w-2.5 h-2.5 rounded-full bg-primary border-2 border-background" />
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-slate-800">{act.type}</span>
                          <span className="text-muted-foreground font-mono text-[10px]">
                            {new Date(act.timestamp).toLocaleString(undefined, { 
                              month: 'short', 
                              day: 'numeric', 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                        <p className="text-slate-600 italic">"{act.note}"</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: EDIT LEAD FORM */}
      {editingLead && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <form 
            onSubmit={handleEditDetails}
            className="bg-card border border-border rounded-2xl w-full max-w-xl p-6 md:p-8 space-y-6 animate-scale-up"
          >
            <div className="flex justify-between items-center border-b border-border pb-4">
              <h2 className="text-lg font-bold text-slate-850">Edit Lead details</h2>
              <Button type="button" onClick={() => setEditingLead(null)} variant="ghost" size="sm" className="h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Full Name</label>
                <Input 
                  type="text"
                  value={editingLead.full_name}
                  onChange={e => setEditingLead({ ...editingLead, full_name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Company Name</label>
                <Input 
                  type="text"
                  value={editingLead.company_name}
                  onChange={e => setEditingLead({ ...editingLead, company_name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Mobile Number</label>
                <Input 
                  type="text"
                  value={editingLead.mobile_number}
                  onChange={e => setEditingLead({ ...editingLead, mobile_number: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Process Bottleneck Description</label>
                <textarea 
                  value={editingLead.process_description}
                  onChange={e => setEditingLead({ ...editingLead, process_description: e.target.value })}
                  rows={3}
                  className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  maxLength={500}
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button 
                type="button" 
                onClick={() => setEditingLead(null)}
                variant="outline"
              >
                Cancel
              </Button>
              <Button type="submit">
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 3: LOG ACTIVITY NOTES */}
      {activityModalLead && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <form 
            onSubmit={submitManualActivity}
            className="bg-card border border-border rounded-2xl w-full max-w-md p-6 space-y-6 animate-scale-up"
          >
            <div className="flex justify-between items-center border-b border-border pb-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Log activity notes</h2>
              <Button type="button" onClick={() => setActivityModalLead(null)} variant="ghost" size="sm" className="h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Activity Type</label>
                <select
                  value={newActivity.type}
                  onChange={e => setNewActivity({ ...newActivity, type: e.target.value })}
                  className="w-full bg-background border border-input rounded-md px-3 h-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="Call Log">📞 Phone Discussion Completed</option>
                  <option value="WhatsApp Log">💬 WhatsApp Outreach Sent</option>
                  <option value="Meeting Notes">🤝 Assessment Scheduled / Done</option>
                  <option value="Proposal Notes">📄 Proposal & Scope Shared</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Discussion / Activity Notes</label>
                <textarea 
                  value={newActivity.note}
                  onChange={e => setNewActivity({ ...newActivity, note: e.target.value })}
                  placeholder="Record summary of conversation..."
                  rows={4}
                  className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button 
                type="button" 
                onClick={() => setActivityModalLead(null)}
                variant="outline"
              >
                Cancel
              </Button>
              <Button type="submit">
                Log Entry
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL 4: SCHEDULE FOLLOWUP */}
      {followupModalLead && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <form 
            onSubmit={handleSaveFollowup}
            className="bg-card border border-border rounded-2xl w-full max-w-md p-6 space-y-6 animate-scale-up"
          >
            <div className="flex justify-between items-center border-b border-border pb-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Schedule Lead followup</h2>
              <Button type="button" onClick={() => setFollowupModalLead(null)} variant="ghost" size="sm" className="h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Next Followup Date</label>
                <Input 
                  type="date"
                  value={followupData.nextFollowupDate}
                  onChange={e => setFollowupData({ ...followupData, nextFollowupDate: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Agenda / Followup Notes</label>
                <textarea 
                  value={followupData.followupNotes}
                  onChange={e => setFollowupData({ ...followupData, followupNotes: e.target.value })}
                  placeholder="What is the agenda for the next outreach?"
                  rows={3}
                  className="w-full bg-background border border-input rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-600">Reminder Alerts Status</label>
                <select
                  value={followupData.reminderStatus}
                  onChange={e => setFollowupData({ ...followupData, reminderStatus: e.target.value })}
                  className="w-full bg-background border border-input rounded-md px-3 h-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="Pending">Pending Alert</option>
                  <option value="Notified">Sent Notification</option>
                  <option value="Muted">Muted</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border">
              <Button 
                type="button" 
                onClick={() => setFollowupModalLead(null)}
                variant="outline"
              >
                Cancel
              </Button>
              <Button type="submit">
                Set Schedule
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Standalone Alert Dialog for dropdown select delete */}
      <AlertDialog open={leadToDelete !== null} onOpenChange={(open) => { if (!open) setLeadToDelete(null); }}>
        <AlertDialogContent className="border border-border rounded-2xl bg-card">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg font-black text-slate-850">Delete this Lead?</AlertDialogTitle>
            <AlertDialogDescription className="text-sm text-slate-600 leading-relaxed">
              This will permanently remove the lead "{leadToDelete?.full_name}" from {leadToDelete?.company_name} along with all logged activities from the CRM database.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2">
            <AlertDialogCancel onClick={() => setLeadToDelete(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (leadToDelete) {
                  handleDeleteLead(leadToDelete);
                }
              }}
              className="bg-red-500 hover:bg-red-600 text-white font-bold"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}
