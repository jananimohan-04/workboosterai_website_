import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Users, Briefcase, RefreshCw, Download, Search, Eye, Trash2, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const API_URL = "";

interface Application {
    id: number;
    name: string;
    phone: string;
    sex: string;
    city: string;
    job_position: string;
    resume_filename: string;
    status: string;
    created_at: string;
}

const CareersAdmin = () => {
    const [applications, setApplications] = useState<Application[]>([]);
    const [filteredApplications, setFilteredApplications] = useState<Application[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterJob, setFilterJob] = useState("");
    const [filterStatus, setFilterStatus] = useState("All Status");
    const { toast } = useToast();

    const jobOptions = [
        "All Positions",
        "AI Engineer",
        "Digital Marketing",
        "Sales Coordinator",
        "Executive Assistant",
    ];

    const fetchApplications = async () => {
        setIsLoading(true);
        try {
            const response = await fetch(`${API_URL}/api/careers/applications`);
            const result = await response.json();

            if (result.success) {
                setApplications(result.data);
                setFilteredApplications(result.data);
            } else {
                toast({
                    title: "Error",
                    description: "Failed to fetch applications",
                    variant: "destructive",
                });
            }
        } catch (error) {
            console.error("Error fetching applications:", error);
            toast({
                title: "Connection Error",
                description: "Could not connect to server",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        try {
            const response = await fetch(`${API_URL}/api/careers/applications/${id}`, {
                method: 'DELETE',
            });
            const result = await response.json();

            if (result.success) {
                toast({
                    title: "Success",
                    description: "Application deleted successfully",
                });
                fetchApplications();
            } else {
                toast({
                    title: "Error",
                    description: result.message || "Failed to delete application",
                    variant: "destructive",
                });
            }
        } catch (error) {
            console.error("Error deleting application:", error);
            toast({
                title: "Error",
                description: "Connection error",
                variant: "destructive",
            });
        }
    };

    const handleUpdateStatus = async (id: number, newStatus: string) => {
        try {
            const response = await fetch(`${API_URL}/api/careers/applications/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus }),
            });
            const result = await response.json();

            if (result.success) {
                toast({
                    title: "Status Updated",
                    description: `Application marked as ${newStatus}`,
                });
                fetchApplications();
            } else {
                toast({
                    title: "Error",
                    description: result.message || "Failed to update status",
                    variant: "destructive",
                });
            }
        } catch (error) {
            console.error("Error updating status:", error);
            toast({
                title: "Error",
                description: "Connection error",
                variant: "destructive",
            });
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    useEffect(() => {
        let filtered = applications;

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(
                (app) =>
                    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    app.phone.includes(searchTerm) ||
                    app.city.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by job position
        if (filterJob && filterJob !== "All Positions") {
            filtered = filtered.filter((app) => app.job_position === filterJob);
        }

        // Filter by status
        if (filterStatus && filterStatus !== "All Status") {
            filtered = filtered.filter((app) => (app.status || "pending").toLowerCase() === filterStatus.toLowerCase());
        }

        setFilteredApplications(filtered);
    }, [searchTerm, filterJob, filterStatus, applications]);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case "pending":
            case "waiting":
                return "bg-yellow-100 text-yellow-800";
            case "selected":
            case "hired":
                return "bg-green-100 text-green-800";
            case "rejected":
                return "bg-red-100 text-red-800";
            case "reviewed":
                return "bg-blue-100 text-blue-800";
            case "contacted":
                return "bg-purple-100 text-purple-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    const stats = {
        total: applications.length,
        aiEngineer: applications.filter((a) => a.job_position === "AI Engineer").length,
        digitalMarketing: applications.filter((a) => a.job_position === "Digital Marketing").length,
        salesCoordinator: applications.filter((a) => a.job_position === "Sales Coordinator").length,
        executiveAssistant: applications.filter((a) => a.job_position === "Executive Assistant").length,
    };

    return (
        <div className="min-h-screen pt-16 bg-gradient-to-b from-background to-muted/30">
            {/* Header */}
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
                            Admin Panel
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold">
                            Career Applications
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            View and manage all candidate applications
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Cards */}
            <section className="py-8">
                <div className="container mx-auto px-4">
                    <AnimatedSection className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
                        {[
                            { label: "Total Applications", value: stats.total, icon: Users, color: "from-primary to-blue-600" },
                            { label: "AI Engineer", value: stats.aiEngineer, icon: Briefcase, color: "from-purple-500 to-pink-500" },
                            { label: "Digital Marketing", value: stats.digitalMarketing, icon: Briefcase, color: "from-orange-500 to-red-500" },
                            { label: "Sales Coordinator", value: stats.salesCoordinator, icon: Briefcase, color: "from-green-500 to-teal-500" },
                            { label: "Executive Assistant", value: stats.executiveAssistant, icon: Briefcase, color: "from-blue-400 to-indigo-500" },
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -3, scale: 1.02 }}
                                className="relative overflow-hidden rounded-xl bg-card border border-border/50 p-4 shadow-card"
                            >
                                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.color} opacity-10 rounded-full -mr-10 -mt-10`}></div>
                                <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                                        <stat.icon className="text-white" size={18} />
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold">{stat.value}</p>
                                        <p className="text-xs text-muted-foreground">{stat.label}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatedSection>
                </div>
            </section>

            {/* Filters & Table */}
            <section className="py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <AnimatedSection delay={0.1}>
                            <Card className="shadow-xl border-t-4 border-t-primary">
                                <CardHeader className="pb-4">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <CardTitle className="flex items-center gap-2">
                                            <Users className="text-primary" size={24} />
                                            Candidates List
                                        </CardTitle>
                                        <Button
                                            onClick={fetchApplications}
                                            variant="outline"
                                            size="sm"
                                            className="w-fit"
                                        >
                                            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
                                            Refresh
                                        </Button>
                                    </div>

                                    {/* Filters */}
                                    <div className="flex flex-col md:flex-row gap-4 mt-4">
                                        <div className="relative flex-1">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                                            <Input
                                                placeholder="Search by name, phone, or city..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="pl-10"
                                            />
                                        </div>
                                        <select
                                            value={filterJob}
                                            onChange={(e) => setFilterJob(e.target.value)}
                                            className="h-10 px-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                        >
                                            {jobOptions.map((job) => (
                                                <option key={job} value={job}>
                                                    {job}
                                                </option>
                                            ))}
                                        </select>
                                        <select
                                            value={filterStatus}
                                            onChange={(e) => setFilterStatus(e.target.value)}
                                            className="h-10 px-3 rounded-md border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                                        >
                                            {["All Status", "Pending", "Waiting", "Selected", "Rejected"].map((status) => (
                                                <option key={status} value={status}>
                                                    {status}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    {isLoading ? (
                                        <div className="flex items-center justify-center py-12">
                                            <RefreshCw className="h-8 w-8 animate-spin text-primary" />
                                            <span className="ml-2 text-muted-foreground">Loading applications...</span>
                                        </div>
                                    ) : filteredApplications.length === 0 ? (
                                        <div className="text-center py-12">
                                            <Users className="mx-auto h-12 w-12 text-muted-foreground/50" />
                                            <p className="mt-4 text-muted-foreground">No applications found</p>
                                        </div>
                                    ) : (
                                        <div className="overflow-x-auto">
                                            <table className="w-full">
                                                <thead>
                                                    <tr className="border-b border-border">
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">S.No</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">Name</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">Phone</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">Sex</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">City</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">Position</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">Resume</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">Status</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">Applied On</th>
                                                        <th className="text-left py-3 px-4 font-semibold text-sm">Actions</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {filteredApplications.map((app, index) => (
                                                        <motion.tr
                                                            key={app.id}
                                                            initial={{ opacity: 0, y: 10 }}
                                                            animate={{ opacity: 1, y: 0 }}
                                                            transition={{ delay: index * 0.05 }}
                                                            className="border-b border-border/50 hover:bg-muted/50 transition-colors"
                                                        >
                                                            <td className="py-3 px-4 text-sm">{index + 1}</td>
                                                            <td className="py-3 px-4">
                                                                <span className="font-medium">{app.name}</span>
                                                            </td>
                                                            <td className="py-3 px-4 text-sm">{app.phone}</td>
                                                            <td className="py-3 px-4 text-sm capitalize">{app.sex}</td>
                                                            <td className="py-3 px-4 text-sm">{app.city}</td>
                                                            <td className="py-3 px-4">
                                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                                                                    {app.job_position}
                                                                </span>
                                                            </td>
                                                            <td className="py-3 px-4">
                                                                {app.resume_filename && (
                                                                    <div className="flex items-center gap-1">
                                                                        <Button
                                                                            variant="ghost"
                                                                            size="sm"
                                                                            className="h-8 px-2 text-primary hover:text-primary"
                                                                            onClick={() => window.open(`${API_URL}/api/careers/resume/view/${app.id}`, '_blank')}
                                                                            title="View Resume"
                                                                        >
                                                                            <Eye size={14} className="mr-1" />
                                                                            View
                                                                        </Button>
                                                                        <Button
                                                                            variant="ghost"
                                                                            size="sm"
                                                                            className="h-8 px-2 text-green-600 hover:text-green-700"
                                                                            onClick={() => {
                                                                                const link = document.createElement('a');
                                                                                link.href = `${API_URL}/api/careers/resume/download/${app.id}`;
                                                                                link.download = app.resume_filename;
                                                                                link.click();
                                                                            }}
                                                                            title="Download Resume"
                                                                        >
                                                                            <Download size={14} className="mr-1" />
                                                                            Download
                                                                        </Button>
                                                                    </div>
                                                                )}
                                                            </td>
                                                            <td className="py-3 px-4">
                                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(app.status)}`}>
                                                                    {app.status || "pending"}
                                                                </span>
                                                            </td>
                                                            <td className="py-3 px-4 text-sm text-muted-foreground">
                                                                {formatDate(app.created_at)}
                                                            </td>
                                                            <td className="py-3 px-4">
                                                                <div className="flex items-center gap-2">
                                                                    <Select
                                                                        onValueChange={(value) => handleUpdateStatus(app.id, value)}
                                                                        defaultValue={app.status || "pending"}
                                                                    >
                                                                        <SelectTrigger className="h-8 w-[110px] text-xs">
                                                                            <SelectValue placeholder="Status" />
                                                                        </SelectTrigger>
                                                                        <SelectContent>
                                                                            <SelectItem value="pending">Pending</SelectItem>
                                                                            <SelectItem value="waiting">Waiting</SelectItem>
                                                                            <SelectItem value="selected">Selected</SelectItem>
                                                                            <SelectItem value="rejected">Rejected</SelectItem>
                                                                        </SelectContent>
                                                                    </Select>

                                                                    <AlertDialog>
                                                                        <AlertDialogTrigger asChild>
                                                                            <Button
                                                                                variant="ghost"
                                                                                size="sm"
                                                                                className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                                                                                title="Delete Application"
                                                                            >
                                                                                <Trash2 size={14} />
                                                                            </Button>
                                                                        </AlertDialogTrigger>
                                                                        <AlertDialogContent>
                                                                            <AlertDialogHeader>
                                                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                                                <AlertDialogDescription>
                                                                                    This will permanently delete the application from {app.name} and remove their resume.
                                                                                </AlertDialogDescription>
                                                                            </AlertDialogHeader>
                                                                            <AlertDialogFooter>
                                                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                                <AlertDialogAction
                                                                                    onClick={() => handleDelete(app.id)}
                                                                                    className="bg-red-500 hover:bg-red-600"
                                                                                >
                                                                                    Delete
                                                                                </AlertDialogAction>
                                                                            </AlertDialogFooter>
                                                                        </AlertDialogContent>
                                                                    </AlertDialog>
                                                                </div>
                                                            </td>
                                                        </motion.tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}

                                    {/* Results count */}
                                    {!isLoading && filteredApplications.length > 0 && (
                                        <div className="mt-4 text-sm text-muted-foreground text-right">
                                            Showing {filteredApplications.length} of {applications.length} applications
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CareersAdmin;
