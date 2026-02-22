import { Header } from "@/components/Header";
import { useComplaints, useUpdateComplaintStatus } from "@/hooks/use-complaints";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Loader2, Search, Filter, MoreVertical, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";
import { motion } from "framer-motion";

export default function Admin() {
  const { data: complaints, isLoading, isError } = useComplaints();
  const updateStatusMutation = useUpdateComplaintStatus();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Mock filtering - in a real app this might be server-side
  const filteredComplaints = complaints?.filter((complaint) => {
    const matchesSearch = 
      complaint.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.mobile.includes(searchTerm) ||
      complaint.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || complaint.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "In Progress": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Resolved": return "bg-green-100 text-green-800 border-green-200";
      case "Rejected": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-slate-100 text-slate-800 border-slate-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pending": return <Clock className="w-3 h-3 mr-1" />;
      case "Resolved": return <CheckCircle className="w-3 h-3 mr-1" />;
      default: return <AlertCircle className="w-3 h-3 mr-1" />;
    }
  };

  const handleStatusUpdate = (id: number, newStatus: string) => {
    updateStatusMutation.mutate({ id, status: newStatus });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-hindi">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 font-display">प्रशासन डैशबोर्ड</h1>
            <p className="text-slate-500">सभी शिकायतों का प्रबंधन (Manage All Complaints)</p>
          </div>
          
          <div className="flex gap-2 items-center bg-white p-1 rounded-lg border shadow-sm">
             <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
               <Input 
                 placeholder="Search by name, mobile..." 
                 className="pl-9 h-10 w-[200px] border-none focus-visible:ring-0"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
             </div>
             <div className="h-6 w-px bg-slate-200" />
             <select 
               className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none px-2 cursor-pointer"
               value={statusFilter}
               onChange={(e) => setStatusFilter(e.target.value)}
             >
               <option value="all">All Status</option>
               <option value="Pending">Pending</option>
               <option value="In Progress">In Progress</option>
               <option value="Resolved">Resolved</option>
             </select>
          </div>
        </div>

        <Card className="shadow-lg border-slate-200">
          <CardHeader className="border-b bg-slate-50/50">
            <CardTitle className="text-lg flex items-center gap-2">
              <Filter className="w-5 h-5 text-primary" />
              शिकायत सूची ({filteredComplaints?.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <Loader2 className="w-10 h-10 animate-spin mb-4 text-primary" />
                <p>Loading data...</p>
              </div>
            ) : isError ? (
              <div className="flex items-center justify-center py-20 text-red-500">
                Failed to load complaints. Please refresh.
              </div>
            ) : filteredComplaints?.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                <div className="bg-slate-100 p-4 rounded-full mb-4">
                  <CheckCircle className="w-8 h-8 text-slate-300" />
                </div>
                <p>कोई शिकायत नहीं मिली (No complaints found)</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50 hover:bg-slate-50">
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>शिकायतकर्ता (Complainant)</TableHead>
                      <TableHead>समस्या (Problem)</TableHead>
                      <TableHead>विवरण (Description)</TableHead>
                      <TableHead>दिनांक (Date)</TableHead>
                      <TableHead>स्थिति (Status)</TableHead>
                      <TableHead className="text-right">कार्रवाई (Action)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredComplaints?.map((complaint) => (
                      <motion.tr 
                        key={complaint.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="group hover:bg-slate-50/50 transition-colors"
                      >
                        <TableCell className="font-mono text-xs text-slate-500">#{complaint.id}</TableCell>
                        <TableCell>
                          <div className="font-medium text-slate-900">{complaint.name}</div>
                          <div className="text-xs text-slate-500">{complaint.mobile}</div>
                          <div className="text-xs text-slate-500 truncate max-w-[150px]">{complaint.address}</div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-normal bg-white">
                            {complaint.problemType}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-[250px] text-sm text-slate-600 line-clamp-2" title={complaint.description}>
                            {complaint.description}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-slate-500 whitespace-nowrap">
                          {format(new Date(complaint.createdAt), 'MMM d, yyyy')}
                        </TableCell>
                        <TableCell>
                          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(complaint.status)}`}>
                            {getStatusIcon(complaint.status)}
                            {complaint.status}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-900">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleStatusUpdate(complaint.id, "Pending")}>
                                Mark as Pending
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleStatusUpdate(complaint.id, "In Progress")}>
                                Mark as In Progress
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleStatusUpdate(complaint.id, "Resolved")} className="text-green-600">
                                Mark as Resolved
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleStatusUpdate(complaint.id, "Rejected")} className="text-red-600">
                                Reject Complaint
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
