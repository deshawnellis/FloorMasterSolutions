import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Plus, 
  FolderOpen, 
  Trash2, 
  Edit2, 
  FileText,
  Building2,
  User,
  Mail,
  Phone,
  MapPin,
  Home
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project, Room } from "@shared/schema";

interface ProjectManagerProps {
  projects: Project[];
  selectedProjectId: string | null;
  selectedRoomId: string | null;
  onCreateProject: (name: string, customer?: { name?: string; email?: string; phone?: string; address?: string }) => void;
  onSelectProject: (projectId: string) => void;
  onSelectRoom: (projectId: string, roomId: string) => void;
  onDeleteProject: (projectId: string) => void;
  onAddRoom: (projectId: string, name: string) => void;
  onDeleteRoom: (projectId: string, roomId: string) => void;
  onUpdateRoom: (projectId: string, roomId: string, updates: Partial<Room>) => void;
  onGeneratePdf: (projectId: string) => void;
  className?: string;
}

export function ProjectManager({
  projects,
  selectedProjectId,
  selectedRoomId,
  onCreateProject,
  onSelectProject,
  onSelectRoom,
  onDeleteProject,
  onAddRoom,
  onDeleteRoom,
  onUpdateRoom,
  onGeneratePdf,
  className
}: ProjectManagerProps) {
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [isNewRoomOpen, setIsNewRoomOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [newRoomName, setNewRoomName] = useState("");

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const handleCreateProject = () => {
    if (!newProjectName.trim()) return;
    onCreateProject(newProjectName.trim(), {
      name: customerName.trim() || undefined,
      email: customerEmail.trim() || undefined,
      phone: customerPhone.trim() || undefined,
      address: customerAddress.trim() || undefined,
    });
    setNewProjectName("");
    setCustomerName("");
    setCustomerEmail("");
    setCustomerPhone("");
    setCustomerAddress("");
    setIsNewProjectOpen(false);
  };

  const handleAddRoom = () => {
    if (!newRoomName.trim() || !selectedProjectId) return;
    onAddRoom(selectedProjectId, newRoomName.trim());
    setNewRoomName("");
    setIsNewRoomOpen(false);
  };

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {/* Project List Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Projects
        </h2>
        <Dialog open={isNewProjectOpen} onOpenChange={setIsNewProjectOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2" data-testid="button-new-project">
              <Plus className="w-4 h-4" />
              New Project
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Project</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="project-name">Project Name</Label>
                <Input
                  id="project-name"
                  placeholder="e.g., Smith Residence"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  data-testid="input-project-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-name" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Customer Name
                </Label>
                <Input
                  id="customer-name"
                  placeholder="John Smith"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  data-testid="input-customer-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Label>
                <Input
                  id="customer-email"
                  type="email"
                  placeholder="john@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  data-testid="input-customer-email"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-phone" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone
                </Label>
                <Input
                  id="customer-phone"
                  placeholder="(555) 123-4567"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  data-testid="input-customer-phone"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="customer-address" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Address
                </Label>
                <Input
                  id="customer-address"
                  placeholder="123 Main St, City, State"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  data-testid="input-customer-address"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsNewProjectOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateProject} disabled={!newProjectName.trim()} data-testid="button-create-project">
                Create Project
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Project Cards */}
      <ScrollArea className="flex-1">
        <div className="space-y-3">
          {projects.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-8 text-center">
                <FolderOpen className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">
                  No projects yet. Create your first project to get started.
                </p>
              </CardContent>
            </Card>
          ) : (
            projects.map(project => (
              <Card
                key={project.id}
                className={cn(
                  "cursor-pointer transition-all hover-elevate",
                  selectedProjectId === project.id && "ring-2 ring-primary"
                )}
                onClick={() => onSelectProject(project.id)}
                data-testid={`project-card-${project.id}`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base truncate">{project.name}</CardTitle>
                      {project.customerName && (
                        <CardDescription className="truncate">
                          {project.customerName}
                        </CardDescription>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          onGeneratePdf(project.id);
                        }}
                        data-testid={`button-pdf-${project.id}`}
                      >
                        <FileText className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProject(project.id);
                        }}
                        data-testid={`button-delete-project-${project.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    {project.rooms.length} room{project.rooms.length !== 1 ? "s" : ""}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Selected Project Rooms */}
      {selectedProject && (
        <div className="border-t pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium flex items-center gap-2">
              <Home className="w-4 h-4" />
              Rooms in {selectedProject.name}
            </h3>
            <Dialog open={isNewRoomOpen} onOpenChange={setIsNewRoomOpen}>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="gap-1" data-testid="button-add-room">
                  <Plus className="w-3 h-3" />
                  Add Room
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Room</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                  <Label htmlFor="room-name">Room Name</Label>
                  <Input
                    id="room-name"
                    placeholder="e.g., Living Room, Kitchen"
                    value={newRoomName}
                    onChange={(e) => setNewRoomName(e.target.value)}
                    className="mt-2"
                    data-testid="input-room-name"
                  />
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsNewRoomOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddRoom} disabled={!newRoomName.trim()} data-testid="button-create-room">
                    Add Room
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {selectedProject.rooms.map(room => (
              <button
                key={room.id}
                onClick={() => onSelectRoom(selectedProject.id, room.id)}
                className={cn(
                  "flex flex-col items-start p-3 rounded-lg text-left transition-all hover-elevate active-elevate-2",
                  selectedRoomId === room.id 
                    ? "bg-accent ring-1 ring-primary" 
                    : "bg-muted/50"
                )}
                data-testid={`room-button-${room.id}`}
              >
                <span className="text-sm font-medium truncate w-full">{room.name}</span>
                {room.squareFeet && (
                  <span className="text-xs text-muted-foreground">{room.squareFeet} sq ft</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
