import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { apiFetch } from "@/lib/api";
import { Plus, Trash2, Edit2 } from "lucide-react";

interface WorkExperience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

const UserExperience = () => {
  const [experiences, setExperiences] = useState<WorkExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    startDate: "",
    endDate: "",
    description: "",
  });

  // Fetch experiences on mount
  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const response = await apiFetch("/api/Users/workExperience/all-work-experiences");
      if (response.ok) {
        const data = await response.json();
        const items = Array.isArray(data) ? data : data.data || [];
        // Use the actual ID from the API - don't generate fake ones
        const itemsWithIds = items.map((item: any) => ({
          ...item,
          // Preserve the actual ID from API (could be 'id', 'workExperienceId', etc.)
          id: item.id || item.workExperienceId || item.experienceId,
        }));
        setExperiences(itemsWithIds);
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch experiences",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error fetching experiences:", error);
      toast({
        title: "Error",
        description: "Failed to fetch experiences",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData({
      company: "",
      role: "",
      startDate: "",
      endDate: "",
      description: "",
    });
    setShowDialog(true);
  };

  const handleEditClick = (experience: WorkExperience) => {
    setEditingId(experience.id);
    setFormData({
      company: experience.company,
      role: experience.role,
      startDate: experience.startDate.split("T")[0],
      endDate: experience.endDate.split("T")[0],
      description: experience.description,
    });
    setShowDialog(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this experience?")) return;

    try {
      const response = await apiFetch(
        `/api/Users/workExperience/${id}`,
        { method: "DELETE" }
      );

      // Check if it's a success status (2xx) or if the API returned an error message
      if (response.ok || response.status === 200 || response.status === 204) {
        setExperiences(experiences.filter((e) => e.id !== id));
        toast({
          title: "Success",
          description: "Experience deleted successfully",
        });
      } else {
        let errorMessage = "Failed to delete experience";
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch (parseError) {
          // Response is not JSON, try to get text
          try {
            const textResponse = await response.text();
            if (textResponse && textResponse !== "xhr error") {
              errorMessage = textResponse;
            }
          } catch (e) {
            // Couldn't parse response
          }
        }
        toast({
          title: "Error",
          description: errorMessage,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error deleting experience:", error);
      toast({
        title: "Error",
        description: "Failed to delete experience",
        variant: "destructive",
      });
    }
  };

  const handleSubmit = async () => {
    if (
      !formData.company ||
      !formData.role ||
      !formData.startDate ||
      !formData.endDate ||
      !formData.description
    ) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    try {
      const payload = {
        company: formData.company,
        role: formData.role,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        description: formData.description,
      };

      if (editingId) {
        // Update existing
        const response = await apiFetch(
          `/api/Users/workExperience/${editingId}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        if (response.ok) {
          // Try to parse response, but it may not have a body
          let updated: any = null;
          try {
            updated = await response.json();
          } catch (e) {
            // No JSON response body, use the form data instead
            updated = payload;
          }

          // Update the experience with new data, preserving the actual ID
          const itemWithId = {
            ...experiences.find((e) => e.id === editingId),
            ...updated,
            id: updated.id || updated.workExperienceId || updated.experienceId || editingId,
          };
          setExperiences(
            experiences.map((e) => (e.id === editingId ? itemWithId : e))
          );
          toast({
            title: "Success",
            description: "Experience updated successfully",
          });
          setShowDialog(false);
        } else {
          let errorMessage = "Failed to update experience";
          try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorMessage;
          } catch (e) {
            // Response is not JSON
          }
          toast({
            title: "Error",
            description: errorMessage,
            variant: "destructive",
          });
        }
      } else {
        // Create new
        const response = await apiFetch(
          "/api/Users/workExperience/add-work-experience",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          }
        );

        if (response.ok) {
          const created = await response.json();
          // Use the actual ID from API response
          const itemWithId = {
            ...created,
            id: created.id || created.workExperienceId || created.experienceId,
          };
          setExperiences([...experiences, itemWithId]);
          toast({
            title: "Success",
            description: "Experience added successfully",
          });
          setShowDialog(false);
        } else {
          let errorMessage = "Failed to add experience";
          try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorMessage;
          } catch (e) {
            // Response is not JSON
          }
          toast({
            title: "Error",
            description: errorMessage,
            variant: "destructive",
          });
        }
      }
    } catch (error) {
      console.error("Error submitting experience:", error);
      toast({
        title: "Error",
        description: "Failed to submit experience",
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-2 border-logo-teal border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Experience</h1>
        <Button
          onClick={handleAddClick}
          className="bg-logo-teal hover:bg-logo-teal/90 text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Experience
        </Button>
      </div>

      {experiences.length === 0 ? (
        <Card>
          <CardContent className="pt-12 pb-12 text-center">
            <p className="text-muted-foreground mb-4">No experience records yet</p>
            <Button
              onClick={handleAddClick}
              variant="outline"
              className="text-logo-teal border-logo-teal hover:bg-logo-teal/10"
            >
              Add Your First Experience
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {experiences.map((experience) => (
            <Card key={experience.id} className="border-logo-teal/20">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      {experience.role}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {experience.company}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(experience.startDate).toLocaleDateString()} -{" "}
                      {new Date(experience.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditClick(experience)}
                      className="text-blue-600 border-blue-200 hover:bg-blue-50"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(experience.id)}
                      className="text-red-600 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">{experience.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingId ? "Update Experience" : "Add Experience"}
            </DialogTitle>
            <DialogDescription>
              {editingId
                ? "Update your work experience details"
                : "Add a new work experience entry"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground">
                Company
              </label>
              <Input
                value={formData.company}
                onChange={(e) =>
                  setFormData({ ...formData, company: e.target.value })
                }
                placeholder="Company name"
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">
                Role
              </label>
              <Input
                value={formData.role}
                onChange={(e) =>
                  setFormData({ ...formData, role: e.target.value })
                }
                placeholder="Job title"
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">
                Start Date
              </label>
              <Input
                type="date"
                value={formData.startDate}
                onChange={(e) =>
                  setFormData({ ...formData, startDate: e.target.value })
                }
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">
                End Date
              </label>
              <Input
                type="date"
                value={formData.endDate}
                onChange={(e) =>
                  setFormData({ ...formData, endDate: e.target.value })
                }
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-foreground">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Describe your experience"
                className="w-full mt-1 px-3 py-2 border border-input rounded-md bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-logo-teal"
                rows={4}
              />
            </div>

            <div className="flex gap-3 justify-end pt-4">
              <Button
                variant="outline"
                onClick={() => setShowDialog(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                className="bg-logo-teal hover:bg-logo-teal/90 text-white"
              >
                {editingId ? "Update" : "Add"} Experience
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserExperience;
