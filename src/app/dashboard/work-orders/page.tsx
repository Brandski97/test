import DashboardNavbar from "@/components/dashboard-navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User, Plus, Filter } from 'lucide-react';
import { redirect } from "next/navigation";
import { createClient } from "../../../../supabase/server";

export default async function WorkOrdersPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  const workOrdersByStatus = {
    pending: [
      { id: 'WO-002', title: 'Conveyor belt alignment', asset: 'Conveyor Belt System', priority: 'medium', assignee: 'Sarah Johnson', dueDate: '2024-01-28', estimatedHours: 2 },
      { id: 'WO-005', title: 'Filter replacement', asset: 'Air Handling Unit', priority: 'low', assignee: 'Tom Brown', dueDate: '2024-02-01', estimatedHours: 1 },
    ],
    assigned: [
      { id: 'WO-003', title: 'Emergency compressor repair', asset: 'Industrial Compressor', priority: 'critical', assignee: 'Mike Wilson', dueDate: '2024-01-22', estimatedHours: 6 },
    ],
    inProgress: [
      { id: 'WO-001', title: 'Replace hydraulic seals', asset: 'Hydraulic Press #1', priority: 'high', assignee: 'John Smith', dueDate: '2024-01-25', estimatedHours: 4 },
    ],
    completed: [
      { id: 'WO-004', title: 'Routine CNC calibration', asset: 'CNC Machine #3', priority: 'low', assignee: 'Lisa Chen', dueDate: '2024-01-20', estimatedHours: 3 },
    ]
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderWorkOrderCard = (workOrder: any) => (
    <Card key={workOrder.id} className="p-4 cursor-pointer hover:shadow-md transition-shadow">
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <h4 className="font-medium text-sm">{workOrder.title}</h4>
          <Badge className={getPriorityColor(workOrder.priority)} variant="secondary">
            {workOrder.priority}
          </Badge>
        </div>
        <p className="text-xs text-gray-600">{workOrder.asset}</p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            {workOrder.assignee}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {workOrder.estimatedHours}h
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Calendar className="w-3 h-3" />
          Due: {workOrder.dueDate}
        </div>
      </div>
    </Card>
  );

  return (
    <>
      <DashboardNavbar />
      <main className="w-full bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Work Order Management</h1>
              <p className="text-gray-600">Drag-and-drop scheduling board with priority-based assignment and real-time status tracking</p>
            </div>
            <Button className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Work Order
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Total Orders</CardTitle>
                <div className="text-2xl font-bold">156</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">In Progress</CardTitle>
                <div className="text-2xl font-bold text-blue-600">23</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Pending</CardTitle>
                <div className="text-2xl font-bold text-yellow-600">12</div>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Overdue</CardTitle>
                <div className="text-2xl font-bold text-red-600">3</div>
              </CardHeader>
            </Card>
          </div>

          {/* Kanban Board */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Pending Column */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Pending</CardTitle>
                  <Badge variant="secondary">{workOrdersByStatus.pending.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {workOrdersByStatus.pending.map(renderWorkOrderCard)}
              </CardContent>
            </Card>

            {/* Assigned Column */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Assigned</CardTitle>
                  <Badge variant="secondary">{workOrdersByStatus.assigned.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {workOrdersByStatus.assigned.map(renderWorkOrderCard)}
              </CardContent>
            </Card>

            {/* In Progress Column */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">In Progress</CardTitle>
                  <Badge variant="secondary">{workOrdersByStatus.inProgress.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {workOrdersByStatus.inProgress.map((workOrder) => (
                  <Card key={workOrder.id} className="p-4 cursor-pointer hover:shadow-md transition-shadow border-blue-200">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm">{workOrder.title}</h4>
                        <Badge className={getPriorityColor(workOrder.priority)} variant="secondary">
                          {workOrder.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600">{workOrder.asset}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {workOrder.assignee}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {workOrder.estimatedHours}h
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        Due: {workOrder.dueDate}
                      </div>
                    </div>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Completed Column */}
            <Card>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Completed</CardTitle>
                  <Badge variant="secondary">{workOrdersByStatus.completed.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {workOrdersByStatus.completed.map((workOrder) => (
                  <Card key={workOrder.id} className="p-4 cursor-pointer hover:shadow-md transition-shadow border-green-200">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm">{workOrder.title}</h4>
                        <Badge className={getPriorityColor(workOrder.priority)} variant="secondary">
                          {workOrder.priority}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600">{workOrder.asset}</p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {workOrder.assignee}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {workOrder.estimatedHours}h
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        Completed: {workOrder.dueDate}
                      </div>
                    </div>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}